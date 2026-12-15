/*!
 * 마라톤 레이더 — app.js
 * 순수 바닐라 JS. 빌드 도구 없이 file:// 에서도 동작합니다.
 */
(function () {
  'use strict';

  var DATA = window.MARATHON_DATA || { races: [] };
  var RACES = (DATA.races || []).slice();
  var WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];
  var KST_MS = 9 * 60 * 60 * 1000;
  var DAY_MS = 24 * 60 * 60 * 1000;
  var SOON_DAYS = 14;

  var STORE_THEME = 'mr.theme';

  var STATUS_META = {
    open:     { label: '접수중', cls: 'st-open', card: 'is-open', rank: 0 },
    soon:     { label: '접수임박', cls: 'st-soon', card: 'is-soon', rank: 1 },
    upcoming: { label: '접수예정', cls: 'st-upcoming', card: 'is-upcoming', rank: 2 },
    closed:   { label: '마감', cls: 'st-closed', card: 'is-closed', rank: 3 },
    tba:      { label: '일정 미발표', cls: 'st-tba', card: 'is-tba', rank: 4 }
  };

  var COURSE_LABEL = { '풀': '풀코스', '하프': '하프', '10K': '10km', '5K': '5km' };

  // 코스에 자전거도로 포함 여부
  var BIKE_META = {
    included: { label: '🚲 자전거도로 포함', cls: 'bp-included' },
    road:     { label: '🏙️ 일반 도로 코스', cls: 'bp-road' },
    unknown:  { label: '❔ 코스 미확인', cls: 'bp-unknown' }
  };

  var state = {
    region: 'all',
    status: 'all',
    courses: [],
    bikeExclude: false,
    q: '',
    view: 'list',
    sort: 'urgency'
  };

  var heroRaceId = null;
  var lastFocused = null;
  var toastTimer = null;

  /* ── 유틸 ─────────────────────────────────────────────── */
  function $(id) { return document.getElementById(id); }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  function parseLocal(str) {
    if (!str) return null;
    var m = /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2}))?/.exec(String(str));
    if (!m) return null;
    return new Date(+m[1], +m[2] - 1, +m[3], m[4] ? +m[4] : 0, m[5] ? +m[5] : 0, 0, 0);
  }

  function startOfDay(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }

  function dayDiff(target, base) {
    return Math.round((startOfDay(target) - startOfDay(base)) / DAY_MS);
  }

  function addDays(d, n) { var x = new Date(d.getTime()); x.setDate(x.getDate() + n); return x; }

  function fmtDate(d) {
    return d.getFullYear() + '.' + pad(d.getMonth() + 1) + '.' + pad(d.getDate()) + ' (' + WEEKDAYS[d.getDay()] + ')';
  }
  function fmtMDW(d) { return (d.getMonth() + 1) + '.' + pad(d.getDate()) + '(' + WEEKDAYS[d.getDay()] + ')'; }

  // 이틀 이상 열리는 대회(endDate)는 날짜 범위로 표시. 예: 2027.04.24 (토)~04.25 (일)
  function fmtRaceDate(race) {
    var d = parseLocal(race.date);
    if (!d) return '';
    var end = race.endDate ? parseLocal(race.endDate) : null;
    if (end && dayDiff(end, d) > 0) return fmtDate(d) + '~' + fmtMDW(end);
    return fmtDate(d);
  }
  function fmtTime(d) { return pad(d.getHours()) + ':' + pad(d.getMinutes()); }
  function fmtHM(d) {
    var h = d.getHours(), m = d.getMinutes();
    return m === 0 ? h + '시' : h + '시 ' + m + '분';
  }
  function fmtShort(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function ymd(d) { return d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()); }

  function courseLabel(str) {
    return String(str || '')
      .split(/\s*·\s*|\s*,\s*/)
      .filter(Boolean)
      .map(function (c) { return COURSE_LABEL[c] || c; })
      .join('·');
  }

  function courseList(race) {
    return (race.courses || []).map(function (c) { return COURSE_LABEL[c] || c; });
  }

  function store(key, value) {
    try {
      if (value === undefined) return window.localStorage.getItem(key);
      window.localStorage.setItem(key, value);
    } catch (e) { /* 사생활 보호 모드 등 */ }
    return null;
  }

  function toast(msg) {
    var el = $('toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'toast';
      el.className = 'toast';
      el.setAttribute('role', 'status');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('is-show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { el.classList.remove('is-show'); }, 2200);
  }

  /* ── 접수 상태 계산 ───────────────────────────────────── */
  function getRegs(race) {
    return (race.regs || []).filter(function (r) { return r && r.start; });
  }

  function computeStatus(race, now) {
    if (race.statusFixed) return race.statusFixed;
    var regs = getRegs(race);
    if (!regs.length) return race.approxReg ? 'upcoming' : 'closed';

    var isOpen = false;
    var nextStart = null;

    regs.forEach(function (r) {
      var s = parseLocal(r.start);
      if (!s) return;
      var e = r.end ? parseLocal(r.end) : null;
      if (s <= now && (!e || e >= now)) isOpen = true;
      else if (s > now && (!nextStart || s < nextStart)) nextStart = s;
    });

    if (isOpen) return 'open';
    if (nextStart) return dayDiff(nextStart, now) <= SOON_DAYS ? 'soon' : 'upcoming';
    return 'closed';
  }

  // 종목별 접수 상태. 대회 전체 상태와 다를 수 있는 경우(예: 합천 풀·하프만 마감)를 분리해서 보여주기 위함.
  function courseStates(race, now) {
    var closed = race.closedCourses || [];
    return (race.courses || []).map(function (course) {
      if (closed.indexOf(course) !== -1) return { course: course, status: 'closed' };
      var covering = getRegs(race).filter(function (r) {
        return String(r.course || '').split(/\s*·\s*|\s*,\s*/).indexOf(course) !== -1;
      });
      if (!covering.length) return { course: course, status: race._status || computeStatus(race, now) };
      var status = 'closed';
      covering.forEach(function (r) {
        var s = parseLocal(r.start);
        var e = r.end ? parseLocal(r.end) : null;
        if (s && s <= now && (!e || e >= now)) status = 'open';
        else if (s && s > now && status !== 'open') {
          status = dayDiff(s, now) <= SOON_DAYS ? 'soon' : 'upcoming';
        }
      });
      return { course: course, status: status };
    });
  }

  function courseChipsHTML(race, now) {
    var states = courseStates(race, now);
    // 상태가 섞인 대회에서만 종목 뒤에 상태를 붙여, 전부 같은 대회 카드가 시끄러워지지 않게 한다.
    var mixed = states.some(function (s) { return s.status !== states[0].status; });
    return states.map(function (s) {
      var label = COURSE_LABEL[s.course] || s.course;
      var suffix = mixed && s.status === 'closed' ? ' · 마감'
        : mixed && s.status === 'open' ? ' · 접수중' : '';
      return '<span class="course-chip' + (mixed ? ' is-' + s.status : '') + '" title="' + esc(label + ' ' + (STATUS_META[s.status] ? STATUS_META[s.status].label : s.status)) + '">'
        + esc(label + suffix) + '</span>';
    }).join('');
  }

  function nextRegEvent(race, now) {
    var open = null;
    var next = null;
    getRegs(race).forEach(function (r) {
      var s = parseLocal(r.start);
      if (!s) return;
      var e = r.end ? parseLocal(r.end) : null;
      if (s <= now && (!e || e >= now)) {
        if (!open || (e && (!open.end || e < open.end))) {
          open = { reg: r, start: s, end: e, kind: 'open' };
        }
      } else if (s > now) {
        if (!next || s < next.start) {
          next = { reg: r, start: s, end: e, kind: 'upcoming' };
        }
      }
    });
    return open || next;
  }

  function ddayText(dateStr, now) {
    var d = parseLocal(dateStr);
    if (!d) return 'TBA';
    var diff = dayDiff(d, now);
    if (diff > 0) return 'D-' + diff;
    if (diff === 0) return 'D-DAY';
    return '종료';
  }

  /* ── 히어로 배너 ──────────────────────────────────────── */
  function pickHero(now) {
    var candidates = [];
    RACES.forEach(function (race) {
      getRegs(race).forEach(function (r) {
        var s = parseLocal(r.start);
        if (!s) return;
        candidates.push({ race: race, reg: r, start: s, end: r.end ? parseLocal(r.end) : null });
      });
    });

    var openNow = candidates.filter(function (c) {
      return c.start <= now && (!c.end || c.end >= now);
    });
    if (openNow.length) {
      // 마감일이 공개된 접수를 먼저, 마감이 가까운 순으로. 마감일 미정 대회는 대회일이 가까운 순으로 뒤에 둡니다.
      openNow.sort(function (a, b) {
        var ae = a.end ? a.end.getTime() : Infinity;
        var be = b.end ? b.end.getTime() : Infinity;
        if (ae !== be) return ae - be;
        var ad = parseLocal(a.race.date), bd = parseLocal(b.race.date);
        return (ad ? ad.getTime() : Infinity) - (bd ? bd.getTime() : Infinity);
      });
      return { type: 'open', item: openNow[0] };
    }

    var upcoming = candidates.filter(function (c) { return c.start > now; });
    if (upcoming.length) {
      upcoming.sort(function (a, b) { return a.start - b.start; });
      return { type: 'next', item: upcoming[0] };
    }
    return null;
  }

  function renderHero(now) {
    var pick = pickHero(now);
    var titleEl = $('heroTitle');
    var subEl = $('heroSub');
    var kickerEl = $('heroKicker');
    var ddayEl = $('heroDday');

    if (!pick) {
      heroRaceId = null;
      kickerEl.textContent = '2027 SEASON';
      ddayEl.textContent = '2027';
      titleEl.textContent = '2027 마라톤 시즌, 접수 일정부터 챙기세요';
      subEl.textContent = '국내 메이저 + 해외 8대 메이저 일정을 한 화면에.';
      $('heroCta').hidden = true;
    } else {
      var item = pick.item;
      var race = item.race;
      heroRaceId = race.id;
      $('heroCta').hidden = false;
      kickerEl.textContent = pick.type === 'open' ? 'NOW OPEN' : 'NEXT REGISTRATION';

      var name = race.shortName || race.name;
      var course = courseLabel(item.reg.course);
      var label = item.reg.label || '접수';

      if (pick.type === 'open') {
        var endDiff = item.end ? dayDiff(item.end, now) : null;
        ddayEl.textContent = endDiff !== null ? 'D-' + endDiff : 'OPEN';
        titleEl.textContent = '지금 접수중! 2027 ' + name + ' ' + course + ' ' + label;
        subEl.textContent = (item.end
          ? fmtDate(item.end) + ' ' + fmtTime(item.end) + ' 마감'
          : '마감일 미정 · 공식 공지 확인');
      } else {
        var diff = dayDiff(item.start, now);
        var when;
        if (diff === 0) when = '오늘';
        else if (diff === 1) when = '내일';
        else if (diff <= 7) when = diff + '일 뒤';
        else when = fmtMDW(item.start);

        ddayEl.textContent = 'D-' + diff;
        titleEl.textContent = when + (item.reg.timeTba ? '' : ' ' + fmtHM(item.start)) + '! 2027 ' + name + ' ' + course + ' ' + label;
        subEl.textContent = (item.reg.timeTba
            ? fmtDate(item.start) + ' 접수 시작 (시작 시각 미공지)'
            : fmtDate(item.start) + ' ' + fmtTime(item.start) + ' 시작'
              + (item.end ? ' ~ ' + fmtMDW(item.end) + ' ' + fmtTime(item.end) : ''))
          + (race.officialLabel ? ' · ' + race.officialLabel : '');
      }
    }

    renderHeroStats(now);
    renderHeroDeadlines(now);
  }

  function renderHeroStats(now) {
    var counts = { open: 0, soon: 0, upcoming: 0, closed: 0, tba: 0 };
    RACES.forEach(function (race) {
      counts[computeStatus(race, now)] += 1;
    });
    $('heroStats').innerHTML =
      '<div class="hero-stat"><b>' + counts.open + '</b><span>지금 접수중</span></div>' +
      '<div class="hero-stat"><b>' + counts.soon + '</b><span>14일 내 접수</span></div>' +
      '<div class="hero-stat"><b>' + RACES.length + '</b><span>수록 대회</span></div>';
  }

  function renderHeroDeadlines(now) {
    var el = $('heroDeadlines');
    var items = [];
    RACES.forEach(function (race) {
      (race.deadlines || []).forEach(function (d) {
        var t = parseLocal(d.at);
        if (!t || t <= now) return;
        var diff = dayDiff(t, now);
        if (diff > 120) return;
        items.push({ at: t, text: fmtMDW(t) + (d.timeTba ? '' : ' ' + fmtTime(t)) + ' · ' + (race.shortName || race.name) + ' ' + d.label, diff: diff });
      });
    });
    items.sort(function (a, b) { return a.at - b.at; });

    if (!items.length) {
      el.hidden = true;
      el.innerHTML = '';
      return;
    }
    el.hidden = false;
    el.innerHTML = items.slice(0, 2).map(function (it) {
      return '<span class="hero-deadline">⏳ D-' + it.diff + ' ' + esc(it.text) + '</span>';
    }).join('');
  }

  /* ── 필터링 ───────────────────────────────────────────── */
  function matchesFilters(race, now) {
    if (state.region !== 'all' && race.region !== state.region) return false;

    var status = computeStatus(race, now);
    if (state.status === 'active') {
      if (status !== 'open' && status !== 'soon') return false;
    } else if (state.status !== 'all' && status !== state.status) {
      return false;
    }

    if (state.courses.length) {
      var hit = state.courses.some(function (c) { return (race.courses || []).indexOf(c) !== -1; });
      if (!hit) return false;
    }

    // 자전거도로 포함이 확인된 코스는 제외 (코스 미확인은 ❔ 뱃지와 함께 표시)
    if (state.bikeExclude && race.bikePath === 'included') return false;

    if (state.q) {
      var hay = [
        race.name, race.shortName, race.en, race.city, race.country,
        race.tier, race.venue, (race.courses || []).join(' '),
        race.bikePathNote,
        (race.bikePath === 'included' ? '자전거도로 자전거길' : (race.bikePath === 'road' ? '일반 도로' : '')),
        (race.notes || []).join(' ')
      ].join(' ').toLowerCase();
      if (hay.indexOf(state.q) === -1) return false;
    }
    return true;
  }

  function sortRaces(list, now) {
    return list.slice().sort(function (a, b) {
      if (state.sort === 'date') {
        var da = parseLocal(a.date), db = parseLocal(b.date);
        if (!da && !db) return 0;
        if (!da) return 1;
        if (!db) return -1;
        return da - db;
      }
      var ra = STATUS_META[a._status].rank;
      var rb = STATUS_META[b._status].rank;
      if (ra !== rb) return ra - rb;
      var ea = parseLocal(a.date), eb = parseLocal(b.date);
      if (!ea && !eb) return 0;
      if (!ea) return 1;
      if (!eb) return -1;
      return ea - eb;
    });
  }

  /* ── 카드 ─────────────────────────────────────────────── */
  function regLine(race, now) {
    if (race._status === 'tba') {
      return {
        text: '2027 일정 미발표 · ' + (race.expectedDate || '시기 미정') + ' 예정 · ' + (race.expectedReg || '접수 시기 미정'),
        urgent: false
      };
    }
    var regs = getRegs(race);
    if (!regs.length) {
      if (!race.regHint) return null;
      return { text: race.regHint, urgent: false };
    }
    var ev = nextRegEvent(race, now);
    if (!ev) {
      var last = regs[regs.length - 1];
      var end = parseLocal(last.end || last.start);
      return {
        text: courseLabel(last.course) + ' ' + last.label + ' 마감 · ' + fmtMDW(end) + ' 종료',
        urgent: false
      };
    }
    if (ev.kind === 'open') {
      var dEnd = ev.end ? dayDiff(ev.end, now) : null;
      var closedNote = (race.closedCourses || []).length
        ? ' · ' + courseLabel(race.closedCourses.join(' · ')) + ' 마감' : '';
      return {
        text: courseLabel(ev.reg.course) + ' ' + ev.reg.label + ' 진행 중 · '
          + (ev.end
              ? fmtMDW(ev.end) + (ev.reg.timeTba ? '' : ' ' + fmtTime(ev.end)) + ' 마감'
              : '마감일 미정')
          + (dEnd !== null ? ' (D-' + dEnd + ')' : '') + closedNote,
        urgent: dEnd !== null && dEnd <= 3
      };
    }
    var dStart = dayDiff(ev.start, now);
    return {
      text: courseLabel(ev.reg.course) + ' ' + ev.reg.label + ' · ' + fmtMDW(ev.start)
        + (ev.reg.timeTba ? ' 시작 (시작 시각 미공지 · D-' + dStart + ')' : ' ' + fmtTime(ev.start) + ' 시작 (D-' + dStart + ')'),
      urgent: dStart <= 3
    };
  }

  function bikeMeta(race) {
    return BIKE_META[race.bikePath] || BIKE_META.unknown;
  }

  function bikeBadgeHTML(race, withNote) {
    var meta = bikeMeta(race);
    var tip = meta.label + (race.bikePathNote ? ' · ' + race.bikePathNote : '');
    var note = withNote && race.bikePathNote ? '<span class="bike-note">' + esc(race.bikePathNote) + '</span>' : '';
    return '<div class="bike-row"><span class="bike-badge ' + meta.cls + '" title="' + esc(tip) + '">' + esc(meta.label) + '</span>' + note + '</div>';
  }

  function bikeChipHTML(race) {
    if (race.bikePath !== 'included') return '';
    var tip = '자전거도로 포함' + (race.bikePathNote ? ' · ' + race.bikePathNote : '');
    return '<span class="tl-bike" title="' + esc(tip) + '">🚲</span>';
  }

  function cardHTML(race, now) {
    var meta = STATUS_META[race._status];
    var dday = ddayText(race.date, now);

    var ddayClass = 'dday';
    if (race.date) {
      var diff = dayDiff(parseLocal(race.date), now);
      if (race._status === 'open') ddayClass += ' is-open';
      else if (diff >= 0 && diff <= 30) ddayClass += ' is-hot';
    }

    var dateCell = race.date
      ? '<span><span class="ico">📅</span>' + esc(fmtRaceDate(race))
        + (race.startTime ? ' ' + esc(race.startTime) : '') + '</span>'
      : '<span><span class="ico">📅</span>' + esc(race.expectedDate ? '2027 · ' + race.expectedDate : '2027 일정 미발표') + '</span>';

    var place = race.venue || (race.city + (race.country ? ', ' + race.country : ''));
    var placeCell = place
      ? '<span title="' + esc(place) + '"><span class="ico">📍</span>' + esc(place) + '</span>'
      : '';

    var line = regLine(race, now);

    return '<article class="race-card ' + meta.card + '" role="button" tabindex="0" data-id="' + esc(race.id) + '" aria-label="' + esc(race.name) + ' 상세 보기">'
      + '<div class="card-top">'
      +   '<div class="race-flag" aria-hidden="true">' + esc(race.flag) + '</div>'
      +   '<div class="race-title"><h3>' + esc(race.name) + '</h3>'
      +     '<p><span class="tier-tag">' + esc(race.tier) + '</span><span>' + esc(race.city) + (race.region === 'world' ? ' · ' + esc(race.country) : '') + '</span></p>'
      +   '</div>'
      +   '<span class="' + ddayClass + '">' + esc(dday) + '</span>'
      + '</div>'
      + '<div class="card-meta">' + dateCell + placeCell + '</div>'
      + bikeBadgeHTML(race, race.bikePath === 'included')
      + '<div class="card-review">' + ratingChipHTML(race) + '</div>'
      + '<div class="card-foot">'
      +   '<div class="course-chips">' + courseChipsHTML(race, now) + '</div>'
      +   '<span class="status-pill ' + meta.cls + '">' + esc(meta.label) + '</span>'
      + '</div>'
      + (line ? '<div class="reg-hint' + (line.urgent ? ' is-urgent' : '') + '"><span class="bell" aria-hidden="true">' + (line.urgent ? '🔥' : '🔔') + '</span><span>' + esc(line.text) + '</span></div>' : '')
      + '</article>';
  }

  /* ── 타임라인 ─────────────────────────────────────────── */
  function timelineHTML(list, now) {
    var dated = list.filter(function (r) { return !!parseLocal(r.date); })
      .sort(function (a, b) { return parseLocal(a.date) - parseLocal(b.date); });
    var tba = list.filter(function (r) { return !parseLocal(r.date); });

    var groups = [];
    var map = {};
    dated.forEach(function (race) {
      var d = parseLocal(race.date);
      var key = d.getFullYear() + '-' + pad(d.getMonth() + 1);
      if (!map[key]) {
        map[key] = { key: key, year: d.getFullYear(), month: d.getMonth() + 1, races: [] };
        groups.push(map[key]);
      }
      map[key].races.push(race);
    });

    var html = groups.map(function (g) {
      var items = g.races.map(function (race) {
        var d = parseLocal(race.date);
        var meta = STATUS_META[race._status];
        var diff = dayDiff(d, now);
        var dateCls = 'tl-date';
        if (race._status === 'open') dateCls += ' is-open';
        else if (diff >= 0 && diff <= 14) dateCls += ' is-soon';
        var summary = courseLabel((race.courses || []).join(' · '));
        return '<div class="tl-item">'
          + '<div class="' + dateCls + '"><b>' + pad(d.getDate()) + '</b><span>' + WEEKDAYS[d.getDay()] + '요일</span></div>'
          + '<button class="tl-body" type="button" data-id="' + esc(race.id) + '">'
          +   '<div class="tl-body-top"><strong>' + esc(race.shortName || race.name) + '</strong>'
          +     bikeChipHTML(race)
          +     '<span class="status-pill ' + meta.cls + '">' + esc(meta.label) + '</span></div>'
          +   '<p>' + esc(race.city) + (race.region === 'world' ? ' · ' + esc(race.country) : '')
          +     (summary ? ' · ' + esc(summary) : '') + ' · ' + esc(ddayText(race.date, now)) + '</p>'
          + '</button>'
          + '</div>';
      }).join('');

      return '<div class="tl-month">'
        + '<div class="tl-month-head"><h3>' + g.year + '년 ' + g.month + '월</h3><span>' + g.races.length + '개 대회</span></div>'
        + '<div class="tl-items">' + items + '</div>'
        + '</div>';
    }).join('');

    if (tba.length) {
      html += '<div class="tl-month">'
        + '<div class="tl-month-head"><h3>일정 미발표</h3><span>' + tba.length + '개 대회</span></div>'
        + '<div class="tl-items">' + tba.map(function (race) {
            var meta = STATUS_META[race._status];
            return '<div class="tl-item">'
              + '<div class="tl-date"><b>TBA</b><span>2027</span></div>'
              + '<button class="tl-body" type="button" data-id="' + esc(race.id) + '">'
              +   '<div class="tl-body-top"><strong>' + esc(race.shortName || race.name) + '</strong>'
              +     bikeChipHTML(race)
              +     '<span class="status-pill ' + meta.cls + '">' + esc(meta.label) + '</span></div>'
              +   '<p class="tl-tba-note">' + esc(race.expectedDate || '시기 미정') + ' 예정 · ' + esc(race.expectedReg || '접수 시기 미정') + '</p>'
              + '</button>'
              + '</div>';
          }).join('') + '</div>'
        + '</div>';
    }

    return html;
  }

  /* ── 렌더 ─────────────────────────────────────────────── */
  function render() {
    var now = new Date();

    RACES.forEach(function (race) { race._status = computeStatus(race, now); });

    var filtered = RACES.filter(function (race) { return matchesFilters(race, now); });
    var sorted = sortRaces(filtered, now);

    var regionLabel = state.region === 'kr' ? '국내 메이저' : state.region === 'world' ? '해외 8대 메이저' : '2027 마라톤 일정';
    $('listTitle').textContent = regionLabel + ' · ' + (state.view === 'list' ? '리스트' : '타임라인');

    var openCount = sorted.filter(function (r) { return r._status === 'open' || r._status === 'soon'; }).length;
    $('resultCount').textContent = sorted.length + '개 대회'
      + (sorted.length ? ' · 접수중·임박 ' + openCount + '개' : '');

    var listView = $('listView');
    var timelineView = $('timelineView');
    var empty = $('emptyState');

    if (!sorted.length) {
      empty.hidden = false;
      listView.hidden = true;
      timelineView.hidden = true;
      listView.innerHTML = '';
      timelineView.innerHTML = '';
    } else {
      empty.hidden = true;
      if (state.view === 'list') {
        listView.hidden = false;
        timelineView.hidden = true;
        listView.innerHTML = sorted.map(function (race) { return cardHTML(race, now); }).join('');
        // 애드센스 인피드 광고를 넣을 때는 index.html의 주석 위치에 광고 단위를 배치합니다.
      } else {
        listView.hidden = true;
        timelineView.hidden = false;
        timelineView.innerHTML = timelineHTML(sorted, now);
      }
    }
    syncControls();
  }

  function syncControls() {
    document.querySelectorAll('.seg-btn').forEach(function (btn) {
      var on = btn.getAttribute('data-region') === state.region;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    document.querySelectorAll('#statusRow .chip').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-status') === state.status);
    });
    document.querySelectorAll('#courseRow .chip').forEach(function (btn) {
      var on = state.courses.indexOf(btn.getAttribute('data-course')) !== -1;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    document.querySelectorAll('#bikeRow .chip').forEach(function (btn) {
      btn.classList.toggle('is-active', state.bikeExclude);
      btn.setAttribute('aria-pressed', state.bikeExclude ? 'true' : 'false');
    });
    document.querySelectorAll('.view-btn').forEach(function (btn) {
      var on = btn.getAttribute('data-view') === state.view;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  /* ── 캘린더 / ICS ─────────────────────────────────────── */
  function kstUtcStamp(str) {
    var m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(String(str || ''));
    if (!m) return null;
    var d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4] - 9, +m[5]));
    return d.getUTCFullYear() + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate())
      + 'T' + pad(d.getUTCHours()) + pad(d.getUTCMinutes()) + '00Z';
  }

  function gcalUrl(opts) {
    var dates;
    if (opts.allDay) {
      dates = ymd(opts.start) + '/' + ymd(addDays(opts.start, 1));
    } else {
      dates = kstUtcStamp(opts.startISO) + '/' + kstUtcStamp(opts.endISO);
    }
    return 'https://calendar.google.com/calendar/render?action=TEMPLATE'
      + '&text=' + encodeURIComponent(opts.title)
      + '&dates=' + dates
      + '&details=' + encodeURIComponent(opts.details || '')
      + '&location=' + encodeURIComponent(opts.location || '');
  }

  function raceGcalUrl(race) {
    var d = parseLocal(race.date);
    var details = (race.summary ? race.summary + '\n\n' : '')
      + '종목: ' + courseList(race).join(', ') + '\n'
      + (race.officialUrl ? '공식: ' + race.officialUrl + '\n' : '')
      + '마라톤 레이더에서 저장';
    return gcalUrl({
      allDay: true,
      start: d,
      title: '🏃 2027 ' + race.name,
      details: details,
      location: race.venue || race.city
    });
  }

  function regGcalUrl(race, reg) {
    var s = parseLocal(reg.start);
    var title = '⏰ ' + race.shortName + ' ' + courseLabel(reg.course) + ' ' + reg.label;
    var details = '접수 시작: ' + fmtDate(s) + (reg.timeTba ? ' (시작 시각 미공지)' : ' ' + fmtTime(s)) + '\n'
      + (reg.end
          ? '접수 마감: ' + fmtDate(parseLocal(reg.end)) + (reg.timeTba ? '' : ' ' + fmtTime(parseLocal(reg.end))) + '\n'
          : '')
      + (reg.note ? reg.note + '\n' : '')
      + (race.officialUrl ? '공식: ' + race.officialUrl : '');
    if (reg.timeTba) {
      return gcalUrl({
        allDay: true,
        start: s,
        title: title,
        details: details,
        location: race.officialLabel || ''
      });
    }
    var startISO = fmtShort(s) + 'T' + fmtTime(s);
    var endISO = fmtShort(s) + 'T' + fmtTime(new Date(s.getTime() + 30 * 60 * 1000));
    return gcalUrl({
      allDay: false,
      startISO: startISO,
      endISO: endISO,
      title: title,
      details: details,
      location: race.officialLabel || ''
    });
  }

  var encoder = typeof TextEncoder !== 'undefined' ? new TextEncoder() : null;

  function byteLen(ch) {
    if (encoder) return encoder.encode(ch).length;
    return encodeURIComponent(ch).replace(/%[0-9A-F]{2}/g, 'x').length;
  }

  function foldLine(line) {
    var out = '';
    var cur = '';
    var bytes = 0;
    for (var i = 0; i < line.length; i++) {
      var ch = line.charAt(i);
      var b = byteLen(ch);
      if (bytes + b > 73) {
        out += cur + '\r\n ';
        cur = '';
        bytes = 0;
      }
      cur += ch;
      bytes += b;
    }
    return out + cur;
  }

  function icsEscape(str) {
    return String(str == null ? '' : str)
      .replace(/\\/g, '\\\\')
      .replace(/;/g, '\\;')
      .replace(/,/g, '\\,')
      .replace(/\r?\n/g, '\\n');
  }

  function buildIcs(race, reg) {
    var stamp = kstUtcStamp(fmtShort(new Date()) + 'T' + fmtTime(new Date()));
    var lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Marathon Radar//2027 Calendar//KO',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      'UID:' + race.id + (reg ? '-' + (reg.start || '') : '') + '@marathon-radar',
      'DTSTAMP:' + stamp
    ];

    if (reg) {
      var sDate = parseLocal(reg.start);
      lines.push('SUMMARY:' + icsEscape('⏰ ' + race.shortName + ' ' + courseLabel(reg.course) + ' ' + reg.label));
      if (reg.timeTba) {
        // 시작 시각이 공지되지 않은 접수는 종일 일정으로 저장합니다.
        lines.push('DTSTART;VALUE=DATE:' + ymd(sDate));
        lines.push('DTEND;VALUE=DATE:' + ymd(addDays(sDate, 1)));
        lines.push('DESCRIPTION:' + icsEscape('접수 시작: ' + fmtDate(sDate) + ' (시작 시각 미공지)'
          + (reg.end ? ' / 마감: ' + fmtDate(parseLocal(reg.end)) : '')
          + (reg.note ? ' / ' + reg.note : '')
          + (race.officialUrl ? ' / ' + race.officialUrl : '')));
        lines.push('LOCATION:' + icsEscape(race.officialLabel || ''));
        lines.push('BEGIN:VALARM', 'TRIGGER:PT9H', 'ACTION:DISPLAY', 'DESCRIPTION:' + icsEscape(race.shortName + ' 접수 시작일'), 'END:VALARM');
      } else {
        var s = kstUtcStamp(reg.start);
        var endDate = new Date(sDate.getTime() + 30 * 60 * 1000);
        lines.push('DTSTART:' + s);
        lines.push('DTEND:' + kstUtcStamp(fmtShort(endDate) + 'T' + fmtTime(endDate)));
        lines.push('DESCRIPTION:' + icsEscape('접수 시작: ' + fmtDate(sDate) + ' ' + fmtTime(sDate)
          + (reg.end ? ' / 마감: ' + fmtDate(parseLocal(reg.end)) + ' ' + fmtTime(parseLocal(reg.end)) : '')
          + (reg.note ? ' / ' + reg.note : '')
          + (race.officialUrl ? ' / ' + race.officialUrl : '')));
        lines.push('LOCATION:' + icsEscape(race.officialLabel || ''));
        lines.push('BEGIN:VALARM', 'TRIGGER:-PT30M', 'ACTION:DISPLAY', 'DESCRIPTION:' + icsEscape(race.shortName + ' 접수 시작 30분 전'), 'END:VALARM');
      }
    } else {
      var d = parseLocal(race.date);
      lines.push('DTSTART;VALUE=DATE:' + ymd(d));
      lines.push('DTEND;VALUE=DATE:' + ymd(addDays(d, 1)));
      lines.push('SUMMARY:' + icsEscape('🏃 2027 ' + race.name));
      lines.push('DESCRIPTION:' + icsEscape((race.summary || '') + (race.officialUrl ? ' / ' + race.officialUrl : '')));
      lines.push('LOCATION:' + icsEscape(race.venue || race.city));
    }

    lines.push('END:VEVENT', 'END:VCALENDAR');
    return lines.map(foldLine).join('\r\n') + '\r\n';
  }

  function downloadIcs(filename, text) {
    var blob = new Blob([text], { type: 'text/calendar;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    window.setTimeout(function () {
      URL.revokeObjectURL(url);
      if (a.parentNode) a.parentNode.removeChild(a);
    }, 1200);
  }

  /* ── 러너 리뷰 (Supabase REST) ─────────────────────────── */
  var SUPABASE = (function () {
    var o = window.MR_SUPABASE || {};
    return {
      url: String(o.url || 'https://vnxfwamcbuddcdswamkb.supabase.co').replace(/\/+$/, ''),
      key: o.key || 'sb_publishable_hGAKlnP7V6z7k6tJL2Drew_25OzmMq9',
      table: o.table || 'race_reviews'
    };
  })();

  var REVIEW_SELECT = 'select=id,race_id,nickname,rating,comment,created_at';
  var REVIEW_LIMIT = 1000;

  var reviews = {
    byRace: {},
    loaded: false,
    loading: false,
    error: null
  };

  var reviewForm = { star: 0, submitting: false };

  function sbHeaders(extra) {
    var h = {
      'apikey': SUPABASE.key,
      'Authorization': 'Bearer ' + SUPABASE.key
    };
    if (extra) {
      for (var k in extra) {
        if (Object.prototype.hasOwnProperty.call(extra, k)) h[k] = extra[k];
      }
    }
    return h;
  }

  function reviewEndpoint(query) {
    return SUPABASE.url + '/rest/v1/' + SUPABASE.table + (query ? '?' + query : '');
  }

  function setReviewRows(rows) {
    var map = {};
    (rows || []).forEach(function (row) {
      if (!row || !row.race_id) return;
      (map[row.race_id] || (map[row.race_id] = [])).push(row);
    });
    reviews.byRace = map;
  }

  function indexReview(row) {
    if (!row || !row.race_id) return;
    var list = reviews.byRace[row.race_id] || (reviews.byRace[row.race_id] = []);
    for (var i = 0; i < list.length; i++) {
      if (String(list[i].id) === String(row.id)) { list[i] = row; return; }
    }
    list.unshift(row);
  }

  function loadReviews() {
    if (reviews.loading) return;
    reviews.loading = true;
    reviews.error = null;
    render();

    fetch(reviewEndpoint(REVIEW_SELECT + '&order=created_at.desc&limit=' + REVIEW_LIMIT), {
      headers: sbHeaders(),
      cache: 'no-store'
    }).then(function (res) {
      if (!res.ok) {
        var err = new Error('review_http_' + res.status);
        err.status = res.status;
        throw err;
      }
      return res.json();
    }).then(function (rows) {
      setReviewRows(rows);
      reviews.loading = false;
      reviews.loaded = true;
      reviews.error = null;
      render();
      refreshSheetReviews();
    }).catch(function (err) {
      reviews.loading = false;
      reviews.loaded = true;
      reviews.error = (err && err.status) ? err.status : 'network';
      render();
      refreshSheetReviews();
    });
  }

  function ratingOf(raceId) {
    var list = reviews.byRace[raceId] || [];
    if (!list.length) return null;
    var sum = 0;
    for (var i = 0; i < list.length; i++) sum += Number(list[i].rating) || 0;
    return { avg: sum / list.length, count: list.length };
  }

  function fmtAvg(n) {
    return (Math.round((Number(n) || 0) * 10) / 10).toFixed(1);
  }

  function starGlyph(v) {
    var n = Math.max(0, Math.min(5, Math.round(Number(v) || 0)));
    var out = '';
    for (var i = 0; i < 5; i++) out += (i < n ? '★' : '☆');
    return out;
  }

  function fmtReviewDate(iso) {
    if (!iso) return '';
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    return d.getFullYear() + '.' + pad(d.getMonth() + 1) + '.' + pad(d.getDate());
  }

  function ratingChipHTML(race) {
    var s = ratingOf(race.id);
    if (s) {
      return '<span class="review-chip is-rated" data-review-jump="1" title="' + esc('평균 ' + fmtAvg(s.avg) + '점 · 리뷰 ' + s.count + '개') + '">'
        + '<b>★ ' + esc(fmtAvg(s.avg)) + '</b><span>(' + s.count + ')</span></span>';
    }
    var tip = reviews.error ? '리뷰를 불러오지 못했어요' : '아직 리뷰가 없어요. 첫 리뷰를 남겨 보세요';
    return '<span class="review-chip' + (reviews.error ? ' is-off' : '') + '" data-review-jump="1" title="' + esc(tip) + '">☆ 리뷰 남기기</span>';
  }

  function reviewItemHTML(row) {
    var rating = Number(row.rating) || 0;
    return '<article class="review-item">'
      + '<div class="review-item-top">'
      +   '<strong class="review-nick">' + esc(row.nickname) + '</strong>'
      +   '<span class="review-stars" role="img" aria-label="' + esc(rating + '점') + '">' + esc(starGlyph(rating)) + '</span>'
      +   '<time class="review-date" datetime="' + esc(row.created_at || '') + '">' + esc(fmtReviewDate(row.created_at)) + '</time>'
      + '</div>'
      + '<p class="review-body">' + esc(row.comment) + '</p>'
      + '</article>';
  }

  function reviewHeadHTML(raceId) {
    if (reviews.error) {
      return '<div class="review-status is-error"><span>리뷰를 불러오지 못했어요.</span>'
        + ' <button type="button" class="mini-btn" data-act="reviews-retry">다시 시도</button></div>';
    }
    if (reviews.loading && !reviews.loaded) {
      return '<div class="review-status">리뷰를 불러오는 중…</div>';
    }
    var s = ratingOf(raceId);
    if (!s) return '<div class="review-status">아직 리뷰가 없어요. 첫 번째 리뷰를 남겨 주세요.</div>';
    return '<div class="review-summary">'
      + '<b class="review-avg-num">' + esc(fmtAvg(s.avg)) + '</b>'
      + '<span class="review-stars" role="img" aria-label="' + esc('평균 ' + fmtAvg(s.avg) + '점 (5점 만점)') + '">' + esc(starGlyph(s.avg)) + '</span>'
      + '<small>리뷰 ' + s.count + '개</small>'
      + '</div>';
  }

  function reviewListHTML(raceId) {
    if (reviews.error) return '';
    var list = reviews.byRace[raceId] || [];
    if (!list.length) return '';
    return list.map(reviewItemHTML).join('');
  }

  function reviewFormHTML() {
    var stars = '';
    for (var i = 1; i <= 5; i++) {
      stars += '<button type="button" class="star-btn" data-star="' + i + '" role="radio" aria-checked="false" aria-label="' + i + '점">★</button>';
    }
    return '<form class="review-form" id="reviewForm" novalidate>'
      + '<p class="review-form-title">리뷰 남기기</p>'
      + '<div class="star-picker" id="starPicker" role="radiogroup" aria-label="별점 선택">' + stars + '</div>'
      + '<p class="star-label" id="starLabel">별점을 선택해 주세요</p>'
      + '<label class="review-field"><span>닉네임</span>'
      +   '<input id="reviewNickname" type="text" maxlength="20" placeholder="1~20자" autocomplete="off" enterkeyhint="next">'
      +   '<em class="field-count" id="nickCount">0/20</em></label>'
      + '<label class="review-field"><span>한줄평</span>'
      +   '<textarea id="reviewComment" rows="3" maxlength="300" placeholder="2~300자 · 어떻게 달렸는지 한 줄로 남겨 주세요"></textarea>'
      +   '<em class="field-count" id="commentCount">0/300</em></label>'
      + '<p class="review-msg" id="reviewMsg" role="status" aria-live="polite"></p>'
      + '<button class="btn btn--primary btn--wide review-submit" id="reviewSubmit" type="submit">리뷰 등록</button>'
      + '<p class="review-note">닉네임과 한줄평은 이 페이지에 공개되며, 등록 후에는 수정·삭제할 수 없습니다.</p>'
      + '</form>';
  }

  function reviewSectionHTML(race) {
    return '<section class="sheet-section review-section" id="reviewSection">'
      + '<h3>러너 리뷰</h3>'
      + '<div class="review-head" id="reviewHead">' + reviewHeadHTML(race.id) + '</div>'
      + '<div class="review-list" id="reviewList">' + reviewListHTML(race.id) + '</div>'
      + reviewFormHTML()
      + '</section>';
  }

  function refreshSheetReviews() {
    if (!sheetRaceId) return;
    var head = $('reviewHead');
    var list = $('reviewList');
    if (!head || !list) return;
    head.innerHTML = reviewHeadHTML(sheetRaceId);
    list.innerHTML = reviewListHTML(sheetRaceId);
  }

  function paintStarPicker() {
    var picker = $('starPicker');
    if (!picker) return;
    var btns = picker.querySelectorAll('.star-btn');
    for (var i = 0; i < btns.length; i++) {
      var value = i + 1;
      btns[i].classList.toggle('is-on', value <= reviewForm.star);
      btns[i].setAttribute('aria-checked', value === reviewForm.star ? 'true' : 'false');
    }
    var label = $('starLabel');
    if (label) {
      var words = { 1: '아쉬워요', 2: '그저 그래요', 3: '괜찮아요', 4: '좋았어요', 5: '최고예요' };
      label.textContent = reviewForm.star
        ? reviewForm.star + '점 · ' + words[reviewForm.star]
        : '별점을 선택해 주세요';
    }
  }

  function updateReviewCounters() {
    var n = $('reviewNickname');
    var c = $('reviewComment');
    var nc = $('nickCount');
    var cc = $('commentCount');
    if (n && nc) nc.textContent = n.value.length + '/20';
    if (c && cc) cc.textContent = c.value.length + '/300';
  }

  function showReviewMsg(msg, kind) {
    var el = $('reviewMsg');
    if (!el) return;
    el.textContent = msg || '';
    el.className = 'review-msg' + (kind ? ' is-' + kind : '');
  }

  function setReviewSubmit(disabled, text) {
    var btn = $('reviewSubmit');
    if (!btn) return;
    btn.disabled = !!disabled;
    btn.textContent = text || '리뷰 등록';
  }

  function resetReviewForm() {
    reviewForm.star = 0;
    var n = $('reviewNickname');
    var c = $('reviewComment');
    if (n) n.value = '';
    if (c) c.value = '';
    paintStarPicker();
    updateReviewCounters();
    showReviewMsg('', '');
    setReviewSubmit(false, '리뷰 등록');
  }

  function submitReview(race) {
    if (!race || reviewForm.submitting) return;
    var nickEl = $('reviewNickname');
    var comEl = $('reviewComment');
    var nickname = nickEl ? nickEl.value.trim() : '';
    var comment = comEl ? comEl.value.trim() : '';
    var rating = reviewForm.star;

    if (!rating || rating < 1 || rating > 5) {
      showReviewMsg('별점을 1~5점 중에서 선택해 주세요.', 'error');
      return;
    }
    if (nickname.length < 1 || nickname.length > 20) {
      showReviewMsg('닉네임은 1~20자로 입력해 주세요.', 'error');
      if (nickEl) nickEl.focus();
      return;
    }
    if (comment.length < 2 || comment.length > 300) {
      showReviewMsg('한줄평은 2~300자로 입력해 주세요.', 'error');
      if (comEl) comEl.focus();
      return;
    }

    reviewForm.submitting = true;
    showReviewMsg('', '');
    setReviewSubmit(true, '등록 중…');

    fetch(reviewEndpoint(''), {
      method: 'POST',
      headers: sbHeaders({ 'Content-Type': 'application/json', 'Prefer': 'return=representation' }),
      body: JSON.stringify({ race_id: race.id, nickname: nickname, rating: rating, comment: comment })
    }).then(function (res) {
      return res.text().then(function (text) {
        var body = null;
        if (text) { try { body = JSON.parse(text); } catch (e) { body = null; } }
        if (!res.ok) {
          var err = new Error('review_http_' + res.status);
          err.status = res.status;
          err.body = body;
          throw err;
        }
        return body;
      });
    }).then(function (body) {
      var row = (Array.isArray(body) ? body[0] : body) || null;
      if (!row || row.id == null) {
        row = {
          id: 'local-' + Date.now(),
          race_id: race.id,
          nickname: nickname,
          rating: rating,
          comment: comment,
          created_at: new Date().toISOString()
        };
      }
      indexReview(row);
      reviewForm.submitting = false;
      resetReviewForm();
      refreshSheetReviews();
      render();
      toast('리뷰를 등록했어요. 감사합니다!');
    }).catch(function (err) {
      reviewForm.submitting = false;
      setReviewSubmit(false, '리뷰 등록');
      var status = err && err.status;
      var msg;
      if (!status) msg = '네트워크가 불안정해 등록하지 못했어요. 잠시 후 다시 시도해 주세요.';
      else if (status === 400) msg = '입력값을 확인해 주세요. (닉네임 1~20자, 한줄평 2~300자, 별점 1~5점)';
      else if (status === 401 || status === 403) msg = '지금은 리뷰 등록을 받을 수 없어요. 잠시 후 다시 시도해 주세요.';
      else if (status === 429) msg = '등록이 잠시 제한됐어요. 조금 뒤에 다시 시도해 주세요.';
      else msg = '리뷰를 등록하지 못했어요. 잠시 후 다시 시도해 주세요.';
      showReviewMsg(msg, 'error');
    });
  }

  /* ── 상세 시트 ────────────────────────────────────────── */
  function findRace(id) {
    for (var i = 0; i < RACES.length; i++) {
      if (RACES[i].id === id) return RACES[i];
    }
    return null;
  }

  function regItemHTML(race, reg, index, now) {
    var s = parseLocal(reg.start);
    var e = reg.end ? parseLocal(reg.end) : null;
    var isLive = s <= now && (!e || e >= now);
    var isNext = !isLive && s > now;
    var dStart = dayDiff(s, now);

    var badge;
    if (isLive) {
      badge = '<span class="status-pill st-open">진행 중</span>';
    } else if (isNext) {
      badge = '<span class="status-pill ' + (dStart <= SOON_DAYS ? 'st-soon' : 'st-upcoming') + '">D-' + dStart + '</span>';
    } else {
      badge = '<span class="status-pill st-closed">종료</span>';
    }

    return '<div class="reg-item' + (isLive ? ' is-live' : '') + (isNext && dStart <= SOON_DAYS ? ' is-next' : '') + '">'
      + '<div class="reg-item-top"><strong>' + esc(courseLabel(reg.course)) + ' · ' + esc(reg.label) + '</strong>' + badge + '</div>'
      + '<div class="reg-item-when">' + (reg.timeTba
          ? esc(fmtDate(s)) + ' 접수 시작 · 시작 시각 미공지 (공식 공지 확인)'
          : esc(fmtDate(s)) + ' ' + esc(fmtTime(s)) + (e ? ' ~ ' + esc(fmtMDW(e)) + ' ' + esc(fmtTime(e)) : ' ~ 마감일 미정')) + '</div>'
      + (reg.note ? '<div class="reg-item-note">' + esc(reg.note) + '</div>' : '')
      + '<div class="reg-item-actions">'
      +   '<a class="mini-btn" href="' + esc(regGcalUrl(race, reg)) + '" target="_blank" rel="noopener">📅 접수일 캘린더 추가</a>'
      +   '<button class="mini-btn" type="button" data-act="ics-reg" data-race="' + esc(race.id) + '" data-reg="' + index + '">.ics 저장</button>'
      + '</div>'
      + '</div>';
  }

  function sheetHTML(race, now) {
    var meta = STATUS_META[race._status];
    var regs = getRegs(race);
    var dday = ddayText(race.date, now);

    var dateValue = race.date
      ? esc(fmtRaceDate(race)) + (race.startTime ? ' <small>' + esc(race.startTime) + '</small>' : '')
      : esc(race.expectedDate || '2027 일정 미발표');

    var rows = '';
    if (regs.length) {
      rows = regs.map(function (reg, i) { return regItemHTML(race, reg, i, now); }).join('');
    } else if (race.regHint) {
      rows = '<div class="reg-item"><div class="reg-item-top"><strong>' + esc(race.regHint) + '</strong>'
        + '<span class="status-pill ' + meta.cls + '">' + esc(meta.label) + '</span></div>'
        + (race.officialUrl ? '<div class="reg-item-note">자세한 접수 기간은 공식 홈페이지에서 확인하세요.</div>' : '')
        + '</div>';
    }

    if ((race.closedCourses || []).length) {
      rows += '<div class="reg-item"><div class="reg-item-top"><strong>'
        + esc(courseLabel(race.closedCourses.join(' · '))) + ' · 접수</strong>'
        + '<span class="status-pill st-closed">마감</span></div>'
        + (race.closedCourseNote ? '<div class="reg-item-note">' + esc(race.closedCourseNote) + '</div>' : '')
        + '</div>';
    }

    var deadlineRows = (race.deadlines || []).map(function (d) {
      var t = parseLocal(d.at);
      return '<div class="reg-item"><div class="reg-item-top"><strong>' + esc(d.label) + '</strong>'
        + '<span class="status-pill ' + (t > now ? 'st-soon' : 'st-closed') + '">' + (t > now ? 'D-' + dayDiff(t, now) : '종료') + '</span></div>'
        + '<div class="reg-item-when">' + esc(fmtDate(t)) + (d.timeTba ? '' : ' ' + esc(fmtTime(t))) + '</div></div>';
    }).join('');

    var fees = (race.fees || []).length
      ? '<section class="sheet-section"><h3>참가비</h3><div class="fee-list">'
        + race.fees.map(function (f) {
            return '<span class="fee-chip">' + esc(courseLabel(f[0])) + '<b>' + esc(f[1]) + '</b></span>';
          }).join('')
        + '</div></section>'
      : '';

    var notes = (race.notes || []).length
      ? '<section class="sheet-section"><h3>체크 포인트</h3><ul class="note-list">'
        + race.notes.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('')
        + '</ul></section>'
      : '';

    var official = race.officialUrl
      ? '<a class="btn btn--primary btn--wide" href="' + esc(race.officialUrl) + '" target="_blank" rel="noopener noreferrer">공식 홈페이지에서 확인하기 ↗</a>'
      : '<span class="btn btn--ghost btn--wide" aria-disabled="true">공식 홈페이지 미확인 · 일정 발표 대기</span>';

    var venue = race.venue || '';
    var locSub = '';
    if (race.city && venue.indexOf(race.city) === -1) {
      locSub = '<small>' + esc(race.city) + (race.region === 'world' ? ', ' + esc(race.country) : '') + '</small>';
    } else if (race.region === 'world' && race.country) {
      locSub = '<small>' + esc(race.country) + '</small>';
    }

    return '<div class="sheet-flag" aria-hidden="true">' + esc(race.flag) + '</div>'
      + '<h2 class="sheet-title" id="sheetTitle">' + esc(race.name) + '</h2>'
      + '<p class="sheet-en">' + esc(race.en) + '</p>'
      + '<div class="sheet-badges">'
      +   '<span class="status-pill ' + meta.cls + '">' + esc(meta.label) + '</span>'
      +   '<span class="tier-tag">' + esc(race.tier) + '</span>'
      +   '<span class="tier-tag">' + esc(race.region === 'kr' ? '국내' : '해외 메이저') + '</span>'
      + '</div>'
      + (race.summary ? '<p class="sheet-summary">' + esc(race.summary) + '</p>' : '')
      + '<dl class="meta-grid">'
      +   '<div class="meta-cell"><dt>대회일</dt><dd>' + dateValue + '</dd></div>'
      +   '<div class="meta-cell"><dt>D-DAY</dt><dd>' + esc(dday) + '</dd></div>'
      +   '<div class="meta-cell is-wide"><dt>장소</dt><dd>' + esc(race.venue || race.city)
      +     locSub + '</dd></div>'
      +   '<div class="meta-cell"><dt>종목</dt><dd><span class="course-chips">' + courseChipsHTML(race, now) + '</span></dd></div>'
      +   '<div class="meta-cell"><dt>구분</dt><dd>' + esc(race.label) + '</dd></div>'
      +   '<div class="meta-cell is-wide"><dt>코스 자전거도로</dt><dd><span class="bike-badge ' + bikeMeta(race).cls + '">' + esc(bikeMeta(race).label) + '</span>'
      +     (race.bikePathNote ? '<small>' + esc(race.bikePathNote) + '</small>' : '') + '</dd></div>'
      + '</dl>'
      + '<section class="sheet-section"><h3>접수 일정</h3><div class="reg-list">' + (rows || '<div class="reg-item"><div class="reg-item-top"><strong>접수 정보 없음</strong></div></div>') + deadlineRows + '</div></section>'
      + fees
      + notes
      + reviewSectionHTML(race)
      + '<div class="sheet-actions">'
      +   official
      +   (race.date ? '<div class="sheet-actions-row">'
      +     '<a class="btn btn--ghost" href="' + esc(raceGcalUrl(race)) + '" target="_blank" rel="noopener">대회일 캘린더 추가</a>'
      +     '<button class="btn btn--ghost" type="button" data-act="ics-race">.ics 저장</button>'
      +   '</div>' : '')
      +   '<div class="sheet-actions-row">'
      +     '<button class="btn btn--ghost" type="button" data-act="share">공유하기</button>'
      +     '<button class="btn btn--ghost" type="button" data-act="copy">링크 복사</button>'
      +   '</div>'
      + '</div>'
      + '<p class="sheet-footnote">' + esc(DATA.sourceNote || '일정은 주최 측 사정으로 변경될 수 있습니다.')
      +   (race.officialLabel ? '<br>공식: ' + esc(race.officialLabel) : '') + '</p>';
  }

  var sheetRaceId = null;

  function scrollSheetTo(el) {
    var sheet = $('sheet');
    var inner = $('sheetInner');
    var scrollable = (sheet && sheet.scrollHeight > sheet.clientHeight + 4) ? sheet : inner;
    if (!el || !scrollable) return;
    var top = el.getBoundingClientRect().top - scrollable.getBoundingClientRect().top + scrollable.scrollTop - 12;
    scrollable.scrollTop = Math.max(0, top);
  }

  function openSheet(id, opts) {
    var race = findRace(id);
    if (!race) return;
    sheetRaceId = id;
    lastFocused = document.activeElement;
    reviewForm.star = 0;
    reviewForm.submitting = false;

    var now = new Date();
    $('sheetInner').innerHTML = sheetHTML(race, now);
    $('sheetInner').scrollTop = 0;
    var sheetScroll = $('sheet');
    if (sheetScroll) sheetScroll.scrollTop = 0;
    paintStarPicker();
    updateReviewCounters();

    var sheet = $('sheet');
    var backdrop = $('backdrop');
    backdrop.hidden = false;
    sheet.hidden = false;
    // 레이아웃 강제 후 애니메이션
    void sheet.offsetHeight;
    sheet.classList.add('is-open');
    backdrop.classList.add('is-show');
    document.body.style.overflow = 'hidden';
    $('sheetClose').focus();

    if (opts && opts.focusReview) {
      var sec = $('reviewSection');
      if (sec) {
        window.setTimeout(function () { scrollSheetTo(sec); }, 40);
      }
    }

    try {
      if (history.replaceState) history.replaceState(null, '', '#race-' + id);
    } catch (e) { /* file:// 등 */ }
  }

  function closeSheet() {
    var sheet = $('sheet');
    var backdrop = $('backdrop');
    if (!sheet.classList.contains('is-open')) return;
    sheet.classList.remove('is-open');
    backdrop.classList.remove('is-show');
    document.body.style.overflow = '';
    sheetRaceId = null;
    window.setTimeout(function () {
      if (!sheet.classList.contains('is-open')) {
        sheet.hidden = true;
        backdrop.hidden = true;
      }
    }, 300);
    try {
      if (history.replaceState) history.replaceState(null, '', location.pathname + location.search);
    } catch (e) { /* ignore */ }
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }

  function shareRace(race) {
    var url = location.href.split('#')[0] + '#race-' + race.id;
    if (navigator.share) {
      navigator.share({
        title: '2027 ' + race.name + ' · ' + fmtDate(parseLocal(race.date || '')),
        text: race.name + ' 일정과 접수 정보를 확인하세요.',
        url: url
      }).catch(function () { /* 사용자가 취소 */ });
    } else {
      copyText(url, '링크를 복사했어요');
    }
  }

  function copyText(text, okMsg) {
    function done() { toast(okMsg || '복사했어요'); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text, done); });
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, done) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); done(); } catch (e) { toast('복사에 실패했어요'); }
    document.body.removeChild(ta);
  }

  /* ── 테마 / 광고 토글 ─────────────────────────────────── */
  var MOON_SVG = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12 3a9 9 0 1 0 9 9 7 7 0 0 1-9-9z"/></svg>';
  var SUN_SVG = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="4.4" fill="currentColor"/><g stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 2.4v2.2M12 19.4v2.2M2.4 12h2.2M19.4 12h2.2M5.2 5.2l1.6 1.6M17.2 17.2l1.6 1.6M18.8 5.2l-1.6 1.6M6.8 17.2l-1.6 1.6"/></g></svg>';

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    var btn = $('themeBtn');
    btn.innerHTML = theme === 'light' ? SUN_SVG : MOON_SVG;
    btn.setAttribute('aria-label', theme === 'light' ? '다크 모드로 전환' : '라이트 모드로 전환');
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'light' ? '#f3f4ef' : '#0a0c10');
  }

  /* ── 이벤트 연결 ──────────────────────────────────────── */
  function bindEvents() {
    document.querySelectorAll('.seg-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.region = btn.getAttribute('data-region');
        render();
      });
    });

    document.querySelectorAll('#statusRow .chip').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.status = btn.getAttribute('data-status');
        render();
      });
    });

    document.querySelectorAll('#courseRow .chip').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var course = btn.getAttribute('data-course');
        var i = state.courses.indexOf(course);
        if (i === -1) state.courses.push(course);
        else state.courses.splice(i, 1);
        render();
      });
    });

    document.querySelectorAll('#bikeRow .chip').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.bikeExclude = !state.bikeExclude;
        render();
      });
    });

    var search = $('searchInput');
    search.addEventListener('input', function () {
      state.q = search.value.trim().toLowerCase();
      render();
    });

    $('sortSelect').addEventListener('change', function (e) {
      state.sort = e.target.value;
      render();
    });

    document.querySelectorAll('.view-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.view = btn.getAttribute('data-view');
        render();
      });
    });

    $('resetFilters').addEventListener('click', function () {
      state.region = 'all';
      state.status = 'all';
      state.courses = [];
      state.bikeExclude = false;
      state.q = '';
      search.value = '';
      state.sort = 'urgency';
      $('sortSelect').value = 'urgency';
      render();
    });

    function openFromEvent(e) {
      var target = e.target.closest ? e.target.closest('[data-id]') : null;
      if (!target) return;
      var jump = e.target.closest ? e.target.closest('[data-review-jump]') : null;
      openSheet(target.getAttribute('data-id'), { focusReview: !!jump });
    }

    $('listView').addEventListener('click', openFromEvent);
    $('timelineView').addEventListener('click', openFromEvent);

    function keyOpen(e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      var card = e.target.closest ? e.target.closest('.race-card') : null;
      if (!card) return;
      e.preventDefault();
      openSheet(card.getAttribute('data-id'));
    }
    $('listView').addEventListener('keydown', keyOpen);

    $('heroCta').addEventListener('click', function () {
      if (heroRaceId) openSheet(heroRaceId);
    });

    $('sheetClose').addEventListener('click', closeSheet);
    $('backdrop').addEventListener('click', closeSheet);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && sheetRaceId) closeSheet();
    });

    $('sheetInner').addEventListener('click', function (e) {
      var starBtn = e.target.closest ? e.target.closest('[data-star]') : null;
      if (starBtn) {
        reviewForm.star = parseInt(starBtn.getAttribute('data-star'), 10) || 0;
        paintStarPicker();
        showReviewMsg('', '');
        return;
      }

      var btn = e.target.closest ? e.target.closest('[data-act]') : null;
      if (!btn) return;
      var act = btn.getAttribute('data-act');

      if (act === 'reviews-retry') {
        loadReviews();
        return;
      }

      var race = findRace(sheetRaceId);
      if (!race) return;

      if (act === 'ics-race') {
        downloadIcs('marathon-' + race.id + '.ics', buildIcs(race, null));
        toast('.ics 파일을 저장했어요');
      } else if (act === 'ics-reg') {
        var idx = parseInt(btn.getAttribute('data-reg'), 10);
        var reg = getRegs(race)[idx];
        if (reg) {
          downloadIcs('marathon-' + race.id + '-reg-' + idx + '.ics', buildIcs(race, reg));
          toast('접수 알림 .ics 파일을 저장했어요');
        }
      } else if (act === 'copy') {
        copyText(location.href.split('#')[0] + '#race-' + race.id, '대회 링크를 복사했어요');
      } else if (act === 'share') {
        shareRace(race);
      }
    });

    $('sheetInner').addEventListener('submit', function (e) {
      if (!e.target || e.target.id !== 'reviewForm') return;
      e.preventDefault();
      submitReview(findRace(sheetRaceId));
    });

    $('sheetInner').addEventListener('input', function (e) {
      if (!e.target) return;
      if (e.target.id !== 'reviewNickname' && e.target.id !== 'reviewComment') return;
      updateReviewCounters();
      var msg = $('reviewMsg');
      if (msg && msg.textContent) showReviewMsg('', '');
    });

    $('sheetInner').addEventListener('keydown', function (e) {
      var el = e.target;
      if (!el || !el.classList || !el.classList.contains('star-btn')) return;
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowUp' && e.key !== 'ArrowLeft' && e.key !== 'ArrowDown') return;
      e.preventDefault();
      var delta = (e.key === 'ArrowRight' || e.key === 'ArrowUp') ? 1 : -1;
      reviewForm.star = Math.min(5, Math.max(1, (reviewForm.star || 1) + delta));
      paintStarPicker();
      var picker = $('starPicker');
      if (picker) {
        var target = picker.querySelector('[data-star="' + reviewForm.star + '"]');
        if (target) target.focus();
      }
    });

    $('themeBtn').addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      applyTheme(next);
      store(STORE_THEME, next);
    });

    window.addEventListener('hashchange', function () {
      var m = /^#race-(.+)$/.exec(location.hash);
      if (m && findRace(m[1])) openSheet(m[1]);
      else if (!m && sheetRaceId) closeSheet();
    });
  }

  /* ── 시작 ─────────────────────────────────────────────── */
  function init() {
    var savedTheme = store(STORE_THEME);
    var prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
    applyTheme(savedTheme || (prefersLight ? 'light' : 'dark'));

    bindEvents();
    render();
    renderHero(new Date());
    loadReviews();

    // 히어로는 접수 일정이 바뀌는 자정/오전 10시를 넘겨도 최신 상태 유지
    window.setInterval(function () {
      renderHero(new Date());
    }, 60 * 1000);

    var m = /^#race-(.+)$/.exec(location.hash);
    if (m && findRace(m[1])) openSheet(m[1]);

    // PWA 서비스 워커 (http/https 에서만)
    if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
      window.addEventListener('load', function () {
        navigator.serviceWorker.register('./sw.js').catch(function () { /* 오프라인 캐시는 선택 사항 */ });
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();