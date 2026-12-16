#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""마라톤 레이더 — 초기 HTML(정적 카드·요약표) 생성기

data/races.js 의 window.MARATHON_DATA 를 읽어, JS 가 실행되지 않는 크롤러도
읽을 수 있는 정적 카드 HTML 과 랜딩 페이지용 요약표 행을 만듭니다.

사용법:
  python3 tools/build_static.py            # 정적 카드 HTML (stdout)
  python3 tools/build_static.py --table    # 요약표 <tr> 행 (stdout)
"""
import sys
import os
import re
import datetime as dt

import esprima

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'data', 'races.js')
NOW = dt.datetime(2026, 12, 16, 9, 45, 0)
WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토']

STATUS_META = {
    'open': {'label': '접수중', 'cls': 'st-open', 'card': 'is-open'},
    'soon': {'label': '접수임박', 'cls': 'st-soon', 'card': 'is-soon'},
    'upcoming': {'label': '접수예정', 'cls': 'st-upcoming', 'card': 'is-upcoming'},
    'closed': {'label': '마감', 'cls': 'st-closed', 'card': 'is-closed'},
    'tba': {'label': '일정 미발표', 'cls': 'st-tba', 'card': 'is-tba'},
}
COURSE_LABEL = {'풀': '풀코스', '하프': '하프', '10K': '10km', '5K': '5km'}
BIKE_META = {
    'included': {'label': '🚲 자전거도로 포함', 'cls': 'bp-included'},
    'road': {'label': '🏙️ 일반 도로 코스', 'cls': 'bp-road'},
    'unknown': {'label': '❔ 코스 미확인', 'cls': 'bp-unknown'},
}


def to_py(node):
    if node is None:
        return None
    t = node.type
    if t == 'ObjectExpression':
        out = {}
        for prop in node.properties:
            key = prop.key.name if prop.key.type == 'Identifier' else to_py(prop.key)
            out[key] = to_py(prop.value)
        return out
    if t == 'ArrayExpression':
        return [to_py(e) for e in node.elements]
    if t == 'Literal':
        return node.value
    if t == 'UnaryExpression' and node.operator == '-':
        return -to_py(node.argument)
    raise ValueError('unsupported node: ' + t)


def load_data():
    with open(SRC, encoding='utf-8') as f:
        code = f.read()
    tree = esprima.parseScript(code)
    for stmt in tree.body:
        if stmt.type != 'ExpressionStatement':
            continue
        expr = stmt.expression
        if expr.type != 'AssignmentExpression':
            continue
        left = expr.left
        if left.type == 'MemberExpression' and left.object.name == 'window' and left.property.name == 'MARATHON_DATA':
            return to_py(expr.right)
    raise RuntimeError('MARATHON_DATA not found')


def esc(s):
    return (str('' if s is None else s)
            .replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;').replace('"', '&quot;'))


def parse_local(s):
    if not s:
        return None
    m = re.match(r'^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2}))?', str(s))
    if not m:
        return None
    y, mo, d = int(m.group(1)), int(m.group(2)), int(m.group(3))
    h = int(m.group(4)) if m.group(4) else 0
    mi = int(m.group(5)) if m.group(5) else 0
    return dt.datetime(y, mo, d, h, mi)


def day_diff(target, base=NOW):
    return (target.date() - base.date()).days


def fmt_date(d):
    return '%s.%s.%s (%s)' % (d.year, str(d.month).zfill(2), str(d.day).zfill(2), WEEKDAYS[(d.weekday() + 1) % 7])


def fmt_race_date(race):
    d = parse_local(race.get('date'))
    if not d:
        return ''
    end = parse_local(race.get('endDate')) if race.get('endDate') else None
    if end and (end.date() - d.date()).days > 0:
        return fmt_date(d) + '~' + fmt_mdw(end)
    return fmt_date(d)


def course_states(race):
    closed = race.get('closedCourses') or []
    out = []
    for course in (race.get('courses') or []):
        if course in closed:
            out.append((course, 'closed')); continue
        covering = [r for r in get_regs(race)
                    if course in [p for p in re.split(r'\s*·\s*|\s*,\s*', str(r.get('course') or '')) if p]]
        if not covering:
            out.append((course, compute_status(race))); continue
        status = 'closed'
        for r in covering:
            s = parse_local(r['start']); e = parse_local(r['end']) if r.get('end') else None
            if s and s <= NOW and (not e or e >= NOW):
                status = 'open'
            elif s and s > NOW and status != 'open':
                status = 'soon' if day_diff(s) <= 14 else 'upcoming'
        out.append((course, status))
    return out


def course_chips_html(race):
    states = course_states(race)
    mixed = bool(states) and any(s != states[0][1] for _, s in states)
    chips = []
    for course, status in states:
        label = COURSE_LABEL.get(course, course)
        suffix = ' · 마감' if mixed and status == 'closed' else ' · 접수중' if mixed and status == 'open' else ''
        cls = 'course-chip' + ((' is-' + status) if mixed else '')
        chips.append('<span class="' + cls + '">' + esc(label + suffix) + '</span>')
    return ''.join(chips)


def course_table_text(race):
    states = course_states(race)
    mixed = bool(states) and any(s != states[0][1] for _, s in states)
    parts = []
    for course, status in states:
        label = COURSE_LABEL.get(course, course)
        if mixed and status == 'closed':
            label += '(마감)'
        parts.append(label)
    return '·'.join(parts)


def fmt_mdw(d):
    return '%d.%s(%s)' % (d.month, str(d.day).zfill(2), WEEKDAYS[(d.weekday() + 1) % 7])


def fmt_time(d):
    return '%s:%s' % (str(d.hour).zfill(2), str(d.minute).zfill(2))


def course_label(s):
    parts = [p for p in re.split(r'\s*·\s*|\s*,\s*', str(s or '')) if p]
    return '·'.join(COURSE_LABEL.get(p, p) for p in parts)


def get_regs(race):
    return [r for r in (race.get('regs') or []) if r and r.get('start')]


def compute_status(race):
    if race.get('statusFixed'):
        return race['statusFixed']
    regs = get_regs(race)
    if not regs:
        return 'upcoming' if race.get('approxReg') else 'closed'
    is_open = False
    next_start = None
    for r in regs:
        s = parse_local(r['start'])
        if not s:
            continue
        e = parse_local(r['end']) if r.get('end') else None
        if s <= NOW and (not e or e >= NOW):
            is_open = True
        elif s > NOW and (not next_start or s < next_start):
            next_start = s
    if is_open:
        return 'open'
    if next_start:
        return 'soon' if day_diff(next_start) <= 14 else 'upcoming'
    return 'closed'


def next_reg_event(race):
    open_ev = None
    nxt = None
    for r in get_regs(race):
        s = parse_local(r['start'])
        if not s:
            continue
        e = parse_local(r['end']) if r.get('end') else None
        if s <= NOW and (not e or e >= NOW):
            if open_ev is None or (e and (not open_ev['end'] or e < open_ev['end'])):
                open_ev = {'reg': r, 'start': s, 'end': e, 'kind': 'open'}
        elif s > NOW:
            if nxt is None or s < nxt['start']:
                nxt = {'reg': r, 'start': s, 'end': e, 'kind': 'upcoming'}
    return open_ev or nxt


def reg_line(race):
    status = compute_status(race)
    if status == 'tba':
        return {'text': '2027 일정 미발표 · ' + (race.get('expectedDate') or '시기 미정') + ' 예정 · ' + (race.get('expectedReg') or '접수 시기 미정'), 'urgent': False}
    regs = get_regs(race)
    if not regs:
        if not race.get('regHint'):
            return None
        return {'text': race['regHint'], 'urgent': False}
    ev = next_reg_event(race)
    if not ev:
        last = regs[-1]
        end = parse_local(last.get('end') or last.get('start'))
        return {'text': course_label(last.get('course')) + ' ' + last.get('label', '') + ' 마감 · ' + fmt_mdw(end) + ' 종료', 'urgent': False}
    if ev['kind'] == 'open':
        d_end = day_diff(ev['end']) if ev['end'] else None
        text = course_label(ev['reg'].get('course')) + ' ' + ev['reg'].get('label', '') + ' 진행 중 · '
        if ev['end']:
            text += fmt_mdw(ev['end']) + ('' if ev['reg'].get('timeTba') else ' ' + fmt_time(ev['end'])) + ' 마감'
        else:
            text += '마감일 미정'
        if d_end is not None:
            text += ' (D-%d)' % d_end
        if race.get('closedCourses'):
            text += ' · ' + course_label(' · '.join(race['closedCourses'])) + ' 마감'
        return {'text': text, 'urgent': d_end is not None and d_end <= 3}
    d_start = day_diff(ev['start'])
    if ev['reg'].get('timeTba'):
        when = fmt_mdw(ev['start']) + ' 시작 (시작 시각 미공지 · D-%d)' % d_start
    elif ev['end'] and ev['end'].date() == ev['start'].date() and ev['end'] > ev['start']:
        # 하루 안에서 시작·마감 시각이 모두 확정된 접수는 시간 범위로 표시
        when = fmt_mdw(ev['start']) + ' ' + fmt_time(ev['start']) + '~' + fmt_time(ev['end']) + ' 접수 (D-%d)' % d_start
    else:
        when = fmt_mdw(ev['start']) + ' ' + fmt_time(ev['start']) + ' 시작 (D-%d)' % d_start
    return {
        'text': course_label(ev['reg'].get('course')) + ' ' + ev['reg'].get('label', '') + ' · ' + when,
        'urgent': d_start <= 3,
    }


def dday_text(date_str):
    d = parse_local(date_str)
    if not d:
        return 'TBA'
    diff = day_diff(d)
    if diff > 0:
        return 'D-%d' % diff
    if diff == 0:
        return 'D-DAY'
    return '종료'


def card_html(race):
    status = compute_status(race)
    meta = STATUS_META[status]
    dday = dday_text(race.get('date'))
    dday_class = 'dday'
    if race.get('date'):
        diff = day_diff(parse_local(race['date']))
        if status == 'open':
            dday_class += ' is-open'
        elif 0 <= diff <= 30:
            dday_class += ' is-hot'

    if race.get('date'):
        date_cell = '<span><span class="ico">📅</span>' + esc(fmt_race_date(race)) + ((' ' + esc(race['startTime'])) if race.get('startTime') else '') + '</span>'
    else:
        date_cell = '<span><span class="ico">📅</span>' + esc('2027 · ' + race['expectedDate'] if race.get('expectedDate') else '2027 일정 미발표') + '</span>'

    place = race.get('venue') or (race.get('city', '') + ((', ' + race['country']) if race.get('country') else ''))
    place_cell = ('<span><span class="ico">📍</span>' + esc(place) + '</span>') if place else ''

    bike = BIKE_META.get(race.get('bikePath'), BIKE_META['unknown'])
    bike_note = ('<span class="bike-note">' + esc(race['bikePathNote']) + '</span>') if race.get('bikePathNote') else ''

    line = reg_line(race)

    official = ''
    if race.get('officialUrl'):
        official = ('<a class="card-official" href="' + esc(race['officialUrl']) + '" target="_blank" rel="noopener">공식 홈페이지 · '
                    + esc(race.get('officialLabel') or race['officialUrl']) + ' ↗</a>')

    courses = course_chips_html(race)

    out = []
    out.append('<article class="race-card ' + meta['card'] + '" data-id="' + esc(race['id']) + '">')
    out.append('  <div class="card-top">')
    out.append('    <div class="race-flag" aria-hidden="true">' + esc(race.get('flag')) + '</div>')
    out.append('    <div class="race-title"><h3>' + esc(race.get('name')) + '</h3>')
    out.append('      <p><span class="tier-tag">' + esc(race.get('tier')) + '</span><span>' + esc(race.get('city'))
               + ((' · ' + esc(race.get('country'))) if race.get('region') == 'world' else '') + '</span></p>')
    out.append('    </div>')
    out.append('    <span class="' + dday_class + '">' + esc(dday) + '</span>')
    out.append('  </div>')
    out.append('  <div class="card-meta">' + date_cell + place_cell + '</div>')
    out.append('  <div class="bike-row"><span class="bike-badge ' + bike['cls'] + '">' + esc(bike['label']) + '</span>' + bike_note + '</div>')
    out.append('  <div class="card-foot">')
    out.append('    <div class="course-chips">' + courses + '</div>')
    out.append('    <span class="status-pill ' + meta['cls'] + '">' + esc(meta['label']) + '</span>')
    out.append('  </div>')
    if line:
        out.append('  <div class="reg-hint' + (' is-urgent' if line['urgent'] else '') + '"><span class="bell" aria-hidden="true">'
                   + ('🔥' if line['urgent'] else '🔔') + '</span><span>' + esc(line['text']) + '</span></div>')
    if official:
        out.append('  ' + official)
    out.append('</article>')
    return '\n'.join(out)


def table_rows(races):
    def key(r):
        d = parse_local(r.get('date'))
        return (d is None, d or dt.datetime.min)
    rows = []
    for race in sorted(races, key=key):
        status = compute_status(race)
        meta = STATUS_META[status]
        date_text = fmt_race_date(race) if race.get('date') else '미발표'
        reg = reg_line(race)
        reg_text = reg['text'] if reg else '-'
        rows.append(
            '<tr>'
            '<td><b>' + esc(race.get('shortName') or race.get('name')) + '</b><br><span class="tbl-sub">'
            + esc(race.get('city')) + ' · ' + esc(race.get('tier')) + '</span></td>'
            '<td>' + esc(date_text) + '</td>'
            '<td>' + esc(course_table_text(race)).replace('(마감)', '<span class="tbl-closed">(마감)</span>') + '</td>'
            '<td><span class="tbl-bike">' + esc(BIKE_META.get(race.get('bikePath'), BIKE_META['unknown'])['label']) + '</span></td>'
            '<td class="tbl-reg' + (' is-closed' if status == 'closed' else '') + '">' + esc(reg_text) + '</td>'
            '<td><span class="status-pill ' + meta['cls'] + '">' + esc(meta['label']) + '</span></td>'
            '</tr>'
        )
    return '\n'.join(rows)


def main():
    data = load_data()
    races = data['races']
    if '--table' in sys.argv:
        sys.stdout.write(table_rows(races))
    else:
        sys.stdout.write('\n'.join(card_html(r) for r in races))


if __name__ == '__main__':
    main()
