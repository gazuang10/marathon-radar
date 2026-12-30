/*!
 * 마라톤 레이더 — 대회 데이터
 * 기준일: 2026-12-30 (국내 일정은 각 대회 공식 홈페이지·공지 확인분)
 * bikePath: 코스에 자전거도로(강변·하천 자전거도로 등)가 포함되는지 여부
 *   "included" = 자전거도로 구간 포함(공식 코스 안내·코스맵·후기로 확인) / "road" = 일반 도로 코스 / "unknown" = 확인 불가·미발표
 * 접수 상태는 app.js 가 오늘 날짜로 자동 계산합니다.
 * statusFixed 가 있으면 그 값을 그대로 사용합니다(해외 메이저 등 접수 기간이 공개되지 않은 경우).
 * closedCourses: 다른 종목은 접수 중인데 이 종목만 이미 마감된 경우. 카드 종목 칩과 접수 안내에 '마감'으로 분리 표시합니다.
 * endDate: 이틀 이상 열리는 대회(런던 등)의 마지막 날. 카드·표에 날짜 범위로 표시합니다.
 */
window.MARATHON_DATA = {
  updatedAt: "2026-12-30",
  sourceNote: "2026-12-30 확인 기준(제34회 경주벚꽃마라톤 2027.04.03(토) 08:00 · 보덕동 행정복지센터 옆 헬기장 공식 확정, 종목별 접수 1.06(수) 하프 10:00 · 1.07(목) 10K 10:00 · 1.08(금) 5K 10:00, 결제 1.11(월) 10:00~1.13(수) 17:00). 접수 일정·참가비는 주최 측 사정으로 변경될 수 있습니다. 코스 자전거도로 여부는 공식 코스 안내·코스맵·러너 후기로 확인한 내용입니다.",
  races: [
    /* ────────────────────────── 국내 메이저 ────────────────────────── */
    {
      id: "goguryeo-2027",
      name: "2027 고구려마라톤 with XEXYMIX",
      shortName: "고구려마라톤",
      en: "Goguryeo Marathon",
      flag: "🇰🇷",
      region: "kr",
      city: "서울",
      country: "대한민국",
      tier: "국내 주요",
      label: "Local Major",
      date: "2027-02-21",
      startTime: "09:00",
      venue: "성북구 우이천 다목적광장",
      courses: ["풀", "32K", "하프", "10K"],
      bikePath: "included",
      bikePathNote: "우이천·중랑천 자전거도로 구간",
      bikePathSource: "대회 코스 안내(우이천 다목적광장→중랑천 왕복)·러너블 대회 소개 '한강 자전거도로를 함께 쓰는 코스'",
      fees: [["풀", "60,000원"], ["32K", "60,000원"], ["하프", "60,000원"], ["10km", "50,000원"]],
      officialUrl: "https://runable.me/comp/21523",
      officialLabel: "runable.me",
      summary: "22년째 이어지는 겨울 마스터즈 대회. 풀·32km·하프·10km 네 종목이 성북구 우이천 다목적광장에서 출발합니다.",
      regs: [
        {
          course: "풀 · 32K · 하프 · 10K",
          label: "일반 접수",
          start: "2026-12-08T14:00",
          end: "2027-01-22T17:00",
          note: "종목별 선착순 · 러너블(runable.me)에서 신청"
        }
      ],
      notes: [
        "2027년 2월 21일(일) 09:00 출발 — 기존 2/28에서 일주일 앞당겨졌습니다.",
        "일반 접수는 2026.12.08(화) 14:00에 열렸고 2027.01.22(금) 17:00까지, 종목별 선착순 마감입니다.",
        "참가비: 풀·32km·하프 60,000원 · 10km 50,000원.",
        "정보 변경·참가 취소도 2027.01.22(금) 17:00까지 러너블에서만 가능합니다."
      ]
    },
    {
      id: "daegu-2027",
      name: "대구마라톤",
      shortName: "대구마라톤",
      en: "Daegu Marathon",
      flag: "🇰🇷",
      region: "kr",
      city: "대구",
      country: "대한민국",
      tier: "골드라벨",
      label: "Gold Label",
      date: "2027-02-28",
      startTime: "08:00",
      venue: "대구 국채보상공원",
      courses: ["풀", "10K", "5K"],
      bikePath: "road",
      bikePathNote: "달구벌대로 등 도심 도로",
      bikePathSource: "대구마라톤 공식 코스맵(달구벌대로·감삼네거리·신매시장네거리 반환)",
      fees: [["풀", "90,000원"], ["10km", "60,000원"], ["5km", "30,000원"]],
      officialUrl: "https://daegumarathon.daegu.go.kr",
      officialLabel: "daegumarathon.daegu.go.kr",
      summary: "골드라벨 국내 대표 풀코스 대회. 대구 도심을 가로지르는 평탄한 코스로 기록 단축에 유리합니다.",
      regs: [
        {
          course: "풀",
          label: "2차 접수",
          start: "2026-11-23T10:00",
          end: "2026-11-24T23:59",
          note: "정원 조기 마감 · 결제 11.25~27 종료"
        },
        {
          course: "10K · 5K",
          label: "2차 접수",
          start: "2026-11-30T10:00",
          end: "2026-12-01T23:59",
          note: "정원 조기 마감 · 결제 12.02~04 종료"
        },
        {
          course: "풀 · 10K · 5K",
          label: "3차 최종접수",
          start: "2026-12-22T10:00:00+09:00",
          end: "2026-12-22T18:00:00+09:00",
          note: "잔여 정원 총 2,300명(풀 1,640 · 10km 630 · 건강달리기 30) · 전 종목 동시 접수 · 결제 12.23 00:00~12.24 23:59 · 결제 후 취소·환불 불가"
        }
      ],
      deadlines: [
        { label: "1·2차 신청분 취소(환불) 마감", at: "2026-12-10T23:59" },
        { label: "3차 최종접수 마감(잔여 2,300명 · 10:00~18:00)", at: "2026-12-22T18:00" },
        { label: "3차 접수 결제 마감(12.23 00:00~12.24 23:59 · 취소·환불 불가)", at: "2026-12-24T23:59" },
        { label: "기록증 추가 제출 마감(3차 접수자·기존 누락자)", at: "2026-12-27T23:59", timeTba: true }
      ],
      notes: [
        "3차 최종접수는 2026년 12월 22일(화) 10:00~18:00에 진행돼 마감됐습니다(취소·환불로 생긴 잔여 정원 총 2,300명: 풀코스 1,640명·10km 630명·건강달리기 30명, 전 종목 동시).",
        "3차 접수분 결제 기간은 12.23(수) 00:00~12.24(목) 23:59이며, 결제 완료 후 참가 취소·환불이 절대 불가합니다.",
        "3차 접수자와 기존 기록증 누락자는 12.23(수)~12.27(일) 23:59까지 기록증을 추가 제출할 수 있고, 제출 기록은 출발 그룹 편성에 반영됩니다.",
        "2차 모집은 시작 3분 만에 약 5,800명이 몰려 마감됐고, 모집 정원은 3만 2천 명입니다.",
        "2027년 2월 28일(일) 08:00, 대구 국채보상공원 출발입니다."
      ]
    },
    {
      id: "seoul-2027",
      name: "서울마라톤 겸 제97회 동아마라톤",
      shortName: "서울마라톤",
      en: "Seoul Marathon · 97th Dong-A Marathon",
      flag: "🇰🇷",
      region: "kr",
      city: "서울",
      country: "대한민국",
      tier: "플래티넘라벨",
      label: "Platinum Label",
      date: "2027-03-21",
      startTime: null,
      venue: "서울 광화문광장 (풀) · 잠실종합운동장 (10km)",
      courses: ["풀", "10K"],
      bikePath: "road",
      bikePathNote: "광화문~잠실 도심 도로",
      bikePathSource: "서울마라톤 공식 코스 안내·서울시 구간별 교통통제 공지",
      fees: [],
      officialUrl: "https://www.seoul-marathon.com",
      officialLabel: "seoul-marathon.com",
      summary: "플래티넘라벨 국내 최고 권위 대회. 2027년에는 제97회 동아마라톤을 겸해 열립니다.",
      statusFixed: "closed",
      regHint: "본접수 마감 · 취소 11.30 종료",
      regs: [],
      deadlines: [
        { label: "참가 취소(환불) 접수 마감", at: "2026-11-30T14:00" }
      ],
      notes: [
        "본접수와 참가 취소(11.30 14:00)가 모두 마감되었습니다.",
        "2026-11-26 공지로 AbbottWMM 플래티넘 라벨 획득을 안내했습니다.",
        "같은 공지에서 2027 골드패키지(아디오스 프로 5 에디션 증정)를 예고했습니다. 가격·신청일은 아직 미정입니다.",
        "풀코스는 광화문광장, 10km는 잠실종합운동장에서 출발합니다."
      ]
    },
    {
      id: "chuncheon-spring-2027",
      name: "제2회 입춘대길 춘천 소양강마라톤",
      shortName: "춘천 소양강마라톤",
      en: "Chuncheon Soyang River Marathon (Spring)",
      flag: "🇰🇷",
      region: "kr",
      city: "춘천",
      country: "대한민국",
      tier: "국내 주요",
      label: "Local Major",
      date: "2027-03-27",
      startTime: "09:00",
      venue: "소양강댐 하류 주차장",
      courses: ["10K", "5K"],
      bikePath: "road",
      bikePathNote: "소양강댐 하류 일대 도로",
      bikePathSource: "공식 코스 안내(신북사거리·천전IC 삼거리 등 도로 경유)·춘천시 교통통제 공지",
      fees: [["10km", "50,000원"], ["5km", "50,000원"]],
      officialUrl: "https://ccpmarathon.kr/spring/",
      officialLabel: "ccpmarathon.kr/spring",
      summary: "입춘대길을 기원하며 소양강댐 하류에서 열리는 봄 시즌 10km·5km 대회. 선착순 3,000명.",
      regs: [
        {
          course: "10K · 5K",
          label: "접수",
          start: "2026-12-02T08:00",
          end: "2027-02-12T18:00",
          note: "선착순 3,000명 · 신청과 동시에 결제"
        }
      ],
      notes: [
        "2027년 3월 27일(토) 09:00, 소양강댐 하류 주차장 출발입니다.",
        "접수 2026.12.02(수) 08:00 ~ 2027.02.12(금) 18:00, 선착순 3,000명.",
        "10km·5km 모두 참가비 50,000원이고 신청과 동시에 결제합니다.",
        "회원가입·로그인 없이 신청할 수 있습니다.",
        "접수 마감 후에는 취소·환불이 되지 않습니다. 문의 033-260-9351·9361(평일 09~18시)."
      ]
    },
    {
      id: "hapcheon-2027",
      name: "제26회 합천벚꽃마라톤",
      shortName: "합천벚꽃마라톤",
      en: "Hapcheon Cherry Blossom Marathon",
      flag: "🇰🇷",
      region: "kr",
      city: "합천",
      country: "대한민국",
      tier: "국내 주요",
      label: "Local Major",
      date: "2027-03-28",
      startTime: null,
      venue: "경남 합천",
      courses: ["풀", "하프", "10K", "5K"],
      bikePath: "road",
      bikePathNote: "황강변 백리벚꽃길 도로",
      bikePathSource: "합천군 차량 전면통제 안내(공설운동장~합천댐)·공식 코스 안내",
      fees: [["풀", "50,000원"], ["하프", "45,000원"], ["10km", "40,000원"], ["5km", "20,000원"]],
      officialUrl: "http://www.hcmrt.or.kr",
      officialLabel: "hcmrt.or.kr",
      summary: "벚꽃 시즌에 열리는 경남 대표 대회. 풀·하프·10km·5km 전 종목, 모집 1만명 선착순.",
      closedCourses: ["풀", "하프"],
      closedCourseNote: "풀·하프는 2026.12.01(화) 09:03 선착순 마감",
      regs: [
        {
          course: "10K · 5K",
          label: "접수",
          start: "2026-12-02T10:00",
          end: null,
          note: "선착순 · 무통장 입금 확인 순 마감"
        }
      ],
      notes: [
        "2027년 3월 28일(일) 개최 — 종목별 출발 08:30·09:00, 경남 합천.",
        "풀·하프는 2026.12.01(화) 09:03 선착순 마감되었습니다.",
        "10km·5km는 12.02(수) 10:00 접수를 열어 지금 신청할 수 있습니다.",
        "회원가입 없이 신청하고 합천군체육회 무통장 계좌로 입금하면, 입금 확인 순으로 참가가 확정됩니다.",
        "모집 1만명 선착순이라 조기 마감될 수 있고, 환불은 2026.12.31(목)까지 환불게시판으로 접수합니다."
      ]
    },
    {
      id: "incheon-k-2027",
      name: "인천 K-마라톤",
      shortName: "인천 K-마라톤",
      en: "Incheon K-Marathon",
      flag: "🇰🇷",
      region: "kr",
      city: "인천",
      country: "대한민국",
      tier: "국내 주요",
      label: "Local Major",
      date: "2027-04-11",
      startTime: "08:00",
      venue: "인천 아시아드주경기장",
      courses: ["풀", "10K", "5K"],
      bikePath: "unknown",
      bikePathNote: "2027 코스 미확정(청라 스카이라인 예정)",
      bikePathSource: "공식 홈페이지 '코스 안내 준비 중'·코스는 확정 후 공개",
      fees: [["풀", "80,000원"], ["10km", "60,000원"], ["5km", "40,000원"]],
      officialUrl: "https://k-player.or.kr/incheon2027",
      officialLabel: "k-player.or.kr/incheon2027",
      summary: "인천 아시아드주경기장을 중심으로 열리는 시즌 초 봄 대회. 풀·10km·5km.",
      statusFixed: "open",
      regHint: "추가 접수 진행 중 · 마감일 미공개",
      regs: [],
      notes: [
        "2027년 4월 11일(일) 08:00, 인천 아시아드주경기장 출발·도착(예정).",
        "정규 접수는 2026.11.12 마감됐고, 취소·미입금분에 한해 11.14(토) 13:00부터 추가 접수를 받고 있습니다.",
        "추가 접수는 마감일이 공개되지 않았고 환불이 되지 않습니다.",
        "풀코스는 하프 2시간 20분 또는 풀 5시간 이내 공식 기록증(2027.03.31까지 제출)이 필요합니다."
      ]
    },
    {
      id: "gyeongju-2027",
      name: "경주국제마라톤",
      shortName: "경주국제마라톤",
      en: "Gyeongju International Marathon",
      flag: "🇰🇷",
      region: "kr",
      city: "경주",
      country: "대한민국",
      tier: "국내 주요",
      label: "Local Major",
      date: null,
      expectedDate: "예년 10월 중순",
      expectedReg: "접수 보통 5월",
      venue: "경북 경주",
      courses: ["풀", "하프"],
      bikePath: "unknown",
      bikePathNote: "북천·형산강 하천 구간 경유 · 노면 미확인",
      bikePathSource: "공식 코스도는 이미지로만 공개 · 북천·형산강 하천 구간을 지나지만 노면(자전거도로/도로) 표기 확인 불가",
      fees: [],
      officialUrl: null,
      statusFixed: "tba",
      notes: [
        "2027년 일정이 아직 공식 발표되지 않았습니다.",
        "예년 기준 10월 중순 개최, 접수는 보통 5월에 열립니다.",
        "공식 일정이 나오면 이 카드에 반영됩니다."
      ]
    },
    {
      id: "chuncheon-2027",
      name: "춘천마라톤",
      shortName: "춘천마라톤",
      en: "Chuncheon Marathon",
      flag: "🇰🇷",
      region: "kr",
      city: "춘천",
      country: "대한민국",
      tier: "국내 주요",
      label: "Local Major",
      date: null,
      expectedDate: "예년 10월 말",
      expectedReg: "접수 보통 6~7월",
      venue: "강원 춘천",
      courses: ["풀", "하프", "10K"],
      bikePath: "road",
      bikePathNote: "의암호 순환 도로",
      bikePathSource: "춘천마라톤 공식 코스 공략 안내(의암호 순환 도로·차선 구간 설명)",
      fees: [],
      officialUrl: "https://www.chuncheonmarathon.com",
      officialLabel: "chuncheonmarathon.com",
      statusFixed: "tba",
      notes: [
        "2027년 일정이 아직 공식 발표되지 않았습니다.",
        "예년 기준 10월 말 개최, 접수는 보통 6~7월에 열립니다."
      ]
    },
    {
      id: "jtbc-seoul-2027",
      name: "JTBC 서울마라톤",
      shortName: "JTBC 서울마라톤",
      en: "JTBC Seoul Marathon",
      flag: "🇰🇷",
      region: "kr",
      city: "서울",
      country: "대한민국",
      tier: "국내 주요",
      label: "Local Major",
      date: null,
      expectedDate: "예년 11월 초",
      expectedReg: "접수 보통 4월 추첨",
      venue: "서울",
      courses: ["풀", "10K"],
      bikePath: "road",
      bikePathNote: "광화문~올림픽공원 도심 도로",
      bikePathSource: "서울시 교통통제 안내(풀코스 전 구간 통제 도로)",
      fees: [],
      officialUrl: "https://marathon.jtbc.com",
      officialLabel: "marathon.jtbc.com",
      statusFixed: "tba",
      notes: [
        "2027년 일정이 아직 공식 발표되지 않았습니다.",
        "예년 기준 11월 초 개최, 접수는 보통 4월 추첨 방식입니다."
      ]
    },
    {
      id: "seoul-half-2027",
      name: "서울하프마라톤",
      shortName: "서울하프마라톤",
      en: "Seoul Half Marathon",
      flag: "🇰🇷",
      region: "kr",
      city: "서울",
      country: "대한민국",
      tier: "국내 주요",
      label: "Local Major",
      date: null,
      expectedDate: "예년 4월 말",
      expectedReg: "접수 보통 12월 중순",
      venue: "서울",
      courses: ["하프", "10K"],
      bikePath: "road",
      bikePathNote: "마포대로·마포대교 등 도로",
      bikePathSource: "공식 대회요강 코스(광화문광장→마포대로→마포대교→양화대교)",
      fees: [],
      officialUrl: "https://www.seoulhalfmarathon.com",
      officialLabel: "seoulhalfmarathon.com",
      statusFixed: "tba",
      notes: [
        "2027년 일정이 아직 공식 발표되지 않았습니다.",
        "예년 기준 4월 말 개최, 접수는 보통 12월 중순에 열립니다.",
        "하프 도전 첫 대회로 인기 있는 코스입니다."
      ]
    },

    /* ───────────── 2027 국내 지역·전마협 대회 (2026-12-11 확인) ───────────── */
    {
      "id": "yeosu-2027",
      "name": "제21회 여수해양마라톤",
      "shortName": "여수해양마라톤",
      "en": "Yeosu Ocean Marathon",
      "flag": "🇰🇷",
      "region": "kr",
      "city": "여수",
      "country": "대한민국",
      "tier": "국내 주요",
      "label": "Local Major",
      "date": "2027-01-10",
      "startTime": "09:30",
      "venue": "여수 진남경기장",
      "courses": [
        "풀",
        "하프",
        "10K",
        "5K"
      ],
      "bikePath": "unknown",
      "bikePathNote": "여수 진남경기장 일원 도로 · 노면 미확인",
      "bikePathSource": "코스 상세 미공개(공식 홈페이지 준비 중) · 노면 확인 불가",
      "fees": [
        [
          "풀",
          "60,000원"
        ],
        [
          "하프",
          "40,000원"
        ],
        [
          "10km",
          "30,000원"
        ],
        [
          "5km",
          "20,000원"
        ]
      ],
      "officialUrl": "http://ysmarathon.co.kr/",
      "officialLabel": "ysmarathon.co.kr",
      "summary": "전남 여수 진남경기장에서 열리는 겨울 풀코스 대회. 풀·하프·10km·5km 4종목, 정원 5,500명.",
      "regs": [
        {
          "course": "풀 · 하프 · 10K · 5K",
          "label": "접수",
          "start": "2026-11-09T10:00",
          "end": "2026-12-18T23:59",
          "note": "종목별로 하루씩 접수 · 선착순 · 11.16부터 남은 자리 통합 접수"
        }
      ],
      "notes": [
        "2027년 1월 10일(일) 09:30 출발, 여수 진남경기장 집결·출발입니다.",
        "출발은 풀 09:30 · 하프 09:40 · 10km 09:50 · 5km 10:00입니다.",
        "접수는 11.09~12.18, 종목별로 하루씩 열고 선착순으로 마감합니다(정원 5,500명).",
        "참가비는 풀 60,000원 · 하프 40,000원 · 10km 30,000원 · 5km 20,000원입니다."
      ]
    },
    {
      "id": "jeonmahyeop-newyear-2027",
      "name": "2027 전마협 새해 동계 마라톤대회",
      "shortName": "전마협 새해 동계",
      "en": "KMA New Year Winter Marathon",
      "flag": "🇰🇷",
      "region": "kr",
      "city": "금산",
      "country": "대한민국",
      "tier": "전마협",
      "label": "KMA",
      "date": "2027-01-10",
      "startTime": "10:00",
      "venue": "금산인삼엑스포 주차장",
      "courses": [
        "하프",
        "10K",
        "5K"
      ],
      "bikePath": "unknown",
      "bikePathNote": "금산 인삼엑스포 일원 도로 · 노면 미확인",
      "bikePathSource": "코스 상세 미확인(전마협 접수처 안내)",
      "fees": [
        [
          "하프",
          "50,000원"
        ],
        [
          "10km",
          "50,000원"
        ],
        [
          "5km",
          "35,000원"
        ]
      ],
      "officialUrl": "https://mara1080.com/event/2c881231-b5dd-4ae8-a587-c02d539566af",
      "officialLabel": "mara1080.com (전마협)",
      "summary": "전국마라톤협회가 금산 인삼엑스포 주차장에서 여는 새해 첫 동계 대회. 하프·10km·5km.",
      "regs": [
        {
          "course": "하프 · 10K · 5K",
          "label": "접수",
          "start": "2026-10-12T10:00",
          "end": null,
          "note": "선착순 · 최종 마감일은 전마협 공지사항에서 안내"
        }
      ],
      "notes": [
        "2027년 1월 10일(일) 10:00 출발, 충남 금산 인삼엑스포 주차장입니다.",
        "전국마라톤협회(전마협) 접수처에서 선착순으로 받고, 최종 마감일은 공지사항으로 알립니다.",
        "참가비는 5km 35,000원 · 10km·하프 50,000원이고 10km·하프는 만 15세 이상입니다.",
        "기념품은 종목별로 메달·기능성 티셔츠·경량패딩 등이 제공됩니다."
      ]
    },
    {
      "id": "polarbear-2027",
      "name": "2027 북극곰 마라톤",
      "shortName": "북극곰 마라톤",
      "en": "Polar Bear Marathon",
      "flag": "🇰🇷",
      "region": "kr",
      "city": "서울",
      "country": "대한민국",
      "tier": "지역 대회",
      "label": "Local",
      "date": "2027-01-23",
      "startTime": "09:00",
      "venue": "신정교 하부 영롱이 억새구장",
      "courses": [
        "하프",
        "10K",
        "5K"
      ],
      "bikePath": "unknown",
      "bikePathNote": "안양천 하천변 코스 · 노면 미확인",
      "bikePathSource": "코스도 미공개 · 자전거도로 포함 여부 확인 불가",
      "fees": [
        [
          "하프",
          "50,000원"
        ],
        [
          "10km",
          "50,000원"
        ],
        [
          "5km",
          "50,000원"
        ]
      ],
      "officialUrl": "http://polarbearrun.kr/",
      "officialLabel": "polarbearrun.kr",
      "summary": "한겨울 안양천 신정교 하부에서 열리는 동계 대회. 하프·10km·5km 전 종목 참가비가 같습니다.",
      "regs": [
        {
          "course": "하프 · 10K · 5K",
          "label": "접수",
          "start": "2026-11-04T10:00",
          "end": "2027-01-17T23:59",
          "note": "1.17 마감 · 정원 차면 조기 마감"
        }
      ],
      "notes": [
        "2027년 1월 23일(토) 09:00 출발, 서울 영등포구 신정교 하부 영롱이 억새구장입니다.",
        "접수는 2026.11.04 ~ 2027.01.17, 정원이 차면 일찍 마감됩니다.",
        "하프·10km·5km 모두 50,000원입니다."
      ]
    },
    {
      "id": "pyeongchang-albom-2027",
      "name": "2027 평창 대관령 알몸 마라톤대회",
      "shortName": "평창 대관령 알몸",
      "en": "Pyeongchang Daegwallyeong Winter Marathon",
      "flag": "🇰🇷",
      "region": "kr",
      "city": "평창",
      "country": "대한민국",
      "tier": "지역 대회",
      "label": "Local",
      "date": "2027-01-31",
      "startTime": "10:30",
      "venue": "대관령눈꽃축제장",
      "courses": [
        "10K",
        "5K"
      ],
      "bikePath": "unknown",
      "bikePathNote": "대관령 눈꽃축제장 일원 도로 · 노면 미확인",
      "bikePathSource": "코스 상세 미확인(전마협 접수처 안내)",
      "fees": [
        [
          "10km",
          "55,000원"
        ],
        [
          "5km",
          "50,000원"
        ]
      ],
      "officialUrl": "https://mara1080.com/event/d243ad5f-f193-4e72-9c7e-c46969437cf8",
      "officialLabel": "mara1080.com (전마협)",
      "summary": "대관령 눈꽃축제 기간에 열리는 겨울 10km·5km 대회. 대관령면체육회 주최, 전마협 주관.",
      "regs": [
        {
          "course": "10K · 5K",
          "label": "접수",
          "start": "2026-11-19T10:00",
          "end": null,
          "note": "선착순 · 최종 마감일은 공지사항에서 안내"
        }
      ],
      "notes": [
        "2027년 1월 31일(일) 10:30 출발, 강원 평창 대관령눈꽃축제장입니다.",
        "접수는 2026.11.19부터 선착순으로 받고, 최종 마감일은 공지사항으로 안내됩니다.",
        "참가비는 10km 55,000원 · 5km 50,000원입니다.",
        "10km는 남녀 2인 1조 '짝꿍런'으로도 신청할 수 있습니다."
      ]
    },
    {
      "id": "goheung-nuriho-2027",
      "name": "2027 전마협 고흥 누리호 마라톤",
      "shortName": "고흥 누리호",
      "en": "Goheung Nuriho Marathon",
      "flag": "🇰🇷",
      "region": "kr",
      "city": "고흥",
      "country": "대한민국",
      "tier": "전마협",
      "label": "KMA",
      "date": "2027-02-13",
      "startTime": "09:00",
      "venue": "고흥만 수변노을공원",
      "courses": [
        "하프",
        "10K",
        "5K"
      ],
      "bikePath": "unknown",
      "bikePathNote": "고흥만 수변노을공원 일원 · 노면 미확인",
      "bikePathSource": "코스 상세 미확인(전마협 접수처 안내)",
      "fees": [
        [
          "하프",
          "50,000원"
        ],
        [
          "10km",
          "50,000원"
        ],
        [
          "5km",
          "35,000원"
        ]
      ],
      "officialUrl": "https://mara1080.com/event/c0c0a4a4-eb54-4f93-a0b8-f21d9b2bd168",
      "officialLabel": "mara1080.com (전마협)",
      "summary": "전남 고흥만 수변노을공원에서 열리는 전마협 2월 대회. 하프·10km·5km, 선착순 1,500명.",
      "regs": [
        {
          "course": "하프 · 10K · 5K",
          "label": "접수",
          "start": "2026-10-12T10:00",
          "end": null,
          "note": "선착순 1,500명(입금 기준) · 최종 마감일은 공지사항"
        }
      ],
      "notes": [
        "2027년 2월 13일(토) 09:00 출발, 전남 고흥만 수변노을공원입니다.",
        "정원은 1,500명(입금 기준)이고, 최종 마감일은 전마협 공지사항으로 안내됩니다.",
        "참가비는 5km 35,000원 · 10km·하프 50,000원입니다."
      ]
    },
    {
      "id": "chocorun-2027",
      "name": "2027 초코런",
      "shortName": "초코런",
      "en": "Choco Run",
      "flag": "🇰🇷",
      "region": "kr",
      "city": "서울",
      "country": "대한민국",
      "tier": "지역 대회",
      "label": "Local",
      "date": "2027-02-14",
      "startTime": "09:00",
      "venue": "신정교하부육상트랙구장",
      "courses": [
        "10K",
        "5K"
      ],
      "bikePath": "unknown",
      "bikePathNote": "안양천 옆 도로 코스 · 자전거길과 분리",
      "bikePathSource": "주최 코스 안내(10km 오목교 반환, 5km 목동교 300m 앞 반환) · 안양천 자전거길 옆 도로",
      "fees": [
        [
          "10km",
          "50,000원"
        ],
        [
          "5km",
          "50,000원"
        ]
      ],
      "officialUrl": "http://www.chocorun.kr/",
      "officialLabel": "chocorun.kr",
      "summary": "발렌타인 시즌에 안양천에서 열리는 10km·5km 대회. 초콜릿과 함께 뛰는 컨셉의 생활체육 대회입니다.",
      "regs": [
        {
          "course": "10K · 5K",
          "label": "접수",
          "start": "2026-11-25T10:00",
          "end": "2027-01-27T12:00",
          "note": "종목별 선착순 · 조기 마감될 수 있음"
        }
      ],
      "notes": [
        "2027년 2월 14일(일) 09:00 출발, 서울 영등포구 신정교하부육상트랙구장입니다.",
        "접수는 2026.11.25 ~ 2027.01.27 12:00, 종목별 선착순입니다.",
        "참가비는 10km·5km 모두 50,000원입니다.",
        "10km는 오목교를 돌아오고, 5km는 목동교 300m 앞에서 반환합니다."
      ]
    },
    {
      "id": "miryang-arirang-2027",
      "name": "제23회 밀양아리랑마라톤대회",
      "shortName": "밀양아리랑마라톤",
      "en": "Miryang Arirang Marathon",
      "flag": "🇰🇷",
      "region": "kr",
      "city": "밀양",
      "country": "대한민국",
      "tier": "국내 주요",
      "label": "Local Major",
      "date": "2027-02-20",
      "startTime": "10:00",
      "venue": "밀양종합운동장",
      "courses": [
        "하프",
        "10K",
        "5K"
      ],
      "bikePath": "unknown",
      "bikePathNote": "밀양종합운동장 일원 도로 · 노면 미확인",
      "bikePathSource": "코스 상세 미확인(대한육상연맹 공인코스 일원)",
      "fees": [
        [
          "하프",
          "40,000원"
        ],
        [
          "10km",
          "30,000원"
        ],
        [
          "5km",
          "20,000원"
        ]
      ],
      "officialUrl": "https://www.miryangmarathon.com/",
      "officialLabel": "miryangmarathon.com",
      "summary": "경남 밀양종합운동장에서 열리는 지역 대표 대회. 하프·10km·5km, 정원 10,000명 선착순.",
      "regs": [
        {
          "course": "하프 · 10K · 5K",
          "label": "접수",
          "start": "2026-11-02T09:00",
          "end": "2027-01-10T23:59",
          "note": "10,000명 선착순 · 결제는 11.05 09:00부터"
        }
      ],
      "notes": [
        "2027년 2월 20일(토) 10:00 출발, 경남 밀양종합운동장입니다.",
        "접수는 2026.11.02 09:00 ~ 2027.01.10, 10,000명 선착순입니다.",
        "출발은 하프 10:00 · 10km 10:15 · 5km 10:30입니다.",
        "참가비는 하프 40,000원 · 10km 30,000원 · 5km 20,000원(학생 10,000원)입니다."
      ]
    },
    {
      "id": "cheongju-musimcheon-sun-2027",
      "name": "2027 전마협 청주 무심천 투데이 마라톤대회 (일)",
      "shortName": "청주 무심천 (일)",
      "en": "Cheongju Musimcheon Today Marathon (Sun)",
      "flag": "🇰🇷",
      "region": "kr",
      "city": "청주",
      "country": "대한민국",
      "tier": "전마협",
      "label": "KMA",
      "date": "2027-02-21",
      "startTime": null,
      "venue": "청주 무심천 롤러스케이트장",
      "courses": [
        "풀",
        "하프",
        "10K",
        "5K"
      ],
      "bikePath": "unknown",
      "bikePathNote": "무심천 자전거길 인접 코스 · 노면 미확인",
      "bikePathSource": "대회장 주소가 '무심천자전거길' · 코스 노면 확인 불가",
      "fees": [],
      "officialUrl": "https://mara1080.com/event/b1aef378-cf4a-43b9-b2fd-a2d1ae33bc15",
      "officialLabel": "mara1080.com (전마협)",
      "summary": "청주 무심천 롤러스케이트장에서 이틀에 걸쳐 열리는 전마협 대회의 일요일 편. 풀·하프·10km·5km.",
      "regs": [
        {
          "course": "풀 · 하프 · 10K · 5K",
          "label": "접수",
          "start": "2026-10-12T10:00",
          "end": null,
          "note": "선착순 · 마감일은 공지사항 · 참가비도 접수처 공지 확인"
        }
      ],
      "notes": [
        "2027년 2월 21일(일), 충북 청주 무심천 롤러스케이트장입니다.",
        "같은 주최가 2월 20일(토) 10km·5km와 하프 대회를 따로 열어, 이틀 모두 대회가 있습니다.",
        "일요일 편은 풀·하프·10km·5km 4종목으로 열립니다.",
        "참가비와 출발 시각은 전마협 접수처 공지에서 확인하세요."
      ]
    },
    {
      "id": "hopedream-winter-2027",
      "name": "희망드림 제24회 동계마라톤대회",
      "shortName": "희망드림 동계",
      "en": "Hope Dream Winter Marathon",
      "flag": "🇰🇷",
      "region": "kr",
      "city": "서울",
      "country": "대한민국",
      "tier": "지역 대회",
      "label": "Local",
      "date": "2027-02-27",
      "startTime": "08:00",
      "venue": "여의도 한강공원 물빛광장",
      "courses": [
        "하프",
        "32K",
        "10K",
        "5K"
      ],
      "bikePath": "unknown",
      "bikePathNote": "여의도 한강공원 일원 · 노면 미확인",
      "bikePathSource": "코스 상세 미확인(한강공원 코스)",
      "fees": [],
      "officialUrl": "https://dkrun.co.kr/",
      "officialLabel": "dkrun.co.kr",
      "summary": "여의도 한강공원 물빛광장에서 열리는 겨울 대회. 하프·32km·10km·5km, 접수는 1월 중순 마감.",
      "regs": [
        {
          "course": "하프 · 32K · 10K · 5K",
          "label": "접수",
          "start": "2026-10-12T00:00",
          "end": "2027-01-10T23:59",
          "note": "1.10 마감"
        }
      ],
      "notes": [
        "2027년 2월 27일(토) 08:00 출발, 서울 여의도 한강공원 물빛광장입니다.",
        "접수는 2026.10.12 ~ 2027.01.10입니다.",
        "참가비는 접수처(공식 홈페이지)에서 확인하세요."
      ]
    },
    {
      "id": "jeongeup-donghak-2027",
      "name": "2027 제133주년 동학농민혁명기념 정읍동학마라톤대회",
      "shortName": "정읍동학마라톤",
      "en": "Jeongeup Donghak Marathon",
      "flag": "🇰🇷",
      "region": "kr",
      "city": "정읍",
      "country": "대한민국",
      "tier": "국내 주요",
      "label": "Local Major",
      "date": "2027-02-28",
      "startTime": "08:30",
      "venue": "정읍체육트레이닝센터",
      "courses": [
        "풀",
        "30K",
        "10K",
        "5K"
      ],
      "bikePath": "unknown",
      "bikePathNote": "정읍 시내·외곽 도로 · 노면 미확인",
      "bikePathSource": "코스 상세 미확인(공식 홈페이지 코스 안내)",
      "fees": [
        [
          "풀",
          "50,000원"
        ],
        [
          "30km",
          "50,000원"
        ],
        [
          "10km",
          "45,000원"
        ],
        [
          "5km",
          "35,000원"
        ]
      ],
      "officialUrl": "http://jp.myrunup.kr/",
      "officialLabel": "jp.myrunup.kr",
      "summary": "동학농민혁명 기념으로 정읍에서 열리는 풀코스 대회. 풀·30km·10km·5km 4종목.",
      "regs": [
        {
          "course": "풀 · 30K · 10K · 5K",
          "label": "접수",
          "start": "2026-11-17T10:00",
          "end": "2027-01-20T23:59",
          "note": "2027.01.20(수) 24:00 마감 · 20명 이상 단체는 이메일 접수"
        }
      ],
      "notes": [
        "2027년 2월 28일(일) 08:30 출발, 전북 정읍체육트레이닝센터입니다.",
        "접수는 2026.11.17 ~ 2027.01.20 24:00까지입니다(공식 홈페이지 확인).",
        "출발은 풀·30km 08:30 · 10km 08:40 · 5km 08:50입니다.",
        "참가비는 풀·30km 50,000원 · 10km 45,000원 · 5km 35,000원입니다."
      ]
    },
    {
      "id": "suwon-half-2027",
      "name": "2027 경기수원국제하프마라톤",
      "shortName": "경기수원국제하프",
      "en": "Gyeonggi Suwon International Half Marathon",
      "flag": "🇰🇷",
      "region": "kr",
      "city": "수원",
      "country": "대한민국",
      "tier": "국내 주요",
      "label": "Local Major",
      "date": "2027-02-28",
      "startTime": "07:30",
      "venue": "수원종합운동장",
      "courses": [
        "하프",
        "10K",
        "5K"
      ],
      "bikePath": "road",
      "bikePathNote": "수원 도심 간선도로 왕복",
      "bikePathSource": "주최 코스 안내(수원종합운동장↔청솔마을사거리↔안죽골삼거리↔푸른지대삼거리 반환)",
      "fees": [
        [
          "하프",
          "60,000원"
        ],
        [
          "10km",
          "60,000원"
        ],
        [
          "5km",
          "50,000원"
        ]
      ],
      "officialUrl": "https://www.ggimarathon.com/ggimarathon/",
      "officialLabel": "ggimarathon.com",
      "summary": "경기신문이 여는 수원 대표 하프 대회. 수원종합운동장에서 출발해 도심 간선도로를 왕복합니다.",
      "regs": [
        {
          "course": "10K · 5K",
          "label": "접수",
          "start": "2026-11-20T10:00",
          "end": null,
          "note": "전 종목 합쳐 10,000명(결제 완료 순) · 마감일 공지 없음"
        }
      ],
      "notes": [
        "2027년 2월 28일(일) 07:30 하프 출발, 06:30 집결입니다. 수원종합운동장 출발·도착.",
        "하프는 2026.11.20 접수 시작 직후 정원이 차 마감됐고, 10km·5km는 남은 자리 접수를 받고 있습니다(마감일 미정).",
        "출발은 하프 07:30 · 10km 07:40 · 5km 07:50이고, 5km는 기록칩·순위가 없습니다.",
        "참가비는 하프·10km 60,000원 · 5km 50,000원, 30명 이상 단체는 1인 5,000원 할인입니다.",
        "전액 환불은 2026.12.06(일) 24:00까지였고 지금은 환불되지 않습니다."
      ],
      "closedCourses": [
        "하프"
      ],
      "closedCourseNote": "하프는 11.20 접수 시작 직후 정원 마감"
    },
    {
      "id": "sanbul-seoul-2027",
      "name": "제11회 산불조심 한국서울마라톤대회",
      "shortName": "산불조심 한국서울",
      "en": "Fire Prevention Seoul Marathon",
      "flag": "🇰🇷",
      "region": "kr",
      "city": "서울",
      "country": "대한민국",
      "tier": "지역 대회",
      "label": "Local",
      "date": "2027-02-28",
      "startTime": "09:00",
      "venue": "광평교 운동장 (탄천·송파둘레길)",
      "courses": [
        "풀",
        "하프",
        "10K",
        "5K"
      ],
      "bikePath": "unknown",
      "bikePathNote": "탄천·송파둘레길 일원 · 노면 미확인",
      "bikePathSource": "대회장 인근이 탄천 자전거길 · 코스 노면 확인 불가",
      "fees": [
        [
          "풀",
          "60,000원"
        ]
      ],
      "officialUrl": "https://nobulrun.com/",
      "officialLabel": "nobulrun.com",
      "summary": "탄천 광평교 운동장에서 열리는 산불조심 캠페인 대회. 풀·하프·10km·5km.",
      "regs": [
        {
          "course": "풀 · 하프 · 10K · 5K",
          "label": "접수",
          "start": "2026-11-10T10:00",
          "end": "2027-01-31T23:59",
          "note": "1.31 마감"
        }
      ],
      "notes": [
        "2027년 2월 28일(일) 09:00 출발, 서울 수서 광평교 운동장(탄천·송파둘레길 족구장)입니다.",
        "접수는 2026.11.10 ~ 2027.01.31입니다.",
        "풀코스 참가비는 60,000원이고, 나머지 종목 참가비는 접수처에서 확인하세요."
      ]
    },
    {
      "id": "moneytoday-31-2027",
      "name": "2027 머니투데이방송 삼일절 마라톤",
      "shortName": "머니투데이 삼일절",
      "en": "MTN Independence Day Marathon",
      "flag": "🇰🇷",
      "region": "kr",
      "city": "서울",
      "country": "대한민국",
      "tier": "국내 주요",
      "label": "Local Major",
      "date": "2027-03-01",
      "startTime": "09:00",
      "venue": "뚝섬한강공원 수변무대",
      "courses": [
        "풀",
        "하프",
        "10K",
        "5K"
      ],
      "bikePath": "unknown",
      "bikePathNote": "뚝섬한강공원 일원 · 노면 미확인",
      "bikePathSource": "코스 상세 미확인(한강공원 코스)",
      "fees": [
        [
          "풀",
          "65,000원"
        ],
        [
          "하프",
          "60,000원"
        ],
        [
          "10km",
          "60,000원"
        ],
        [
          "5km",
          "35,000원"
        ]
      ],
      "officialUrl": "https://mara1080.com/event/83acaaf1-1e30-411a-ac71-5e909ba1f7d9",
      "officialLabel": "mara1080.com (전마협)",
      "summary": "삼일절에 뚝섬한강공원에서 열리는 4종목 대회. 풀코스는 최근 1년 기록증이 필요합니다.",
      "regs": [
        {
          "course": "풀 · 하프 · 10K · 5K",
          "label": "접수",
          "start": "2026-10-06T10:00",
          "end": null,
          "note": "선착순 7,000명 · 신청·입금이 차면 마감"
        }
      ],
      "notes": [
        "2027년 3월 1일(월) 09:00 출발, 서울 뚝섬한강공원 수변무대입니다.",
        "정원은 7,000명 선착순이고, 신청·입금이 차면 바로 마감됩니다.",
        "풀코스는 만 19세 이상·최근 1년 하프 2시간 또는 풀 5시간 이내 기록증이 필요합니다.",
        "참가비는 풀 65,000원 · 하프·10km 60,000원 · 5km 35,000원입니다."
      ]
    },
    {
      "id": "anyangcheon-spring-2027",
      "name": "2027 안양천 새봄맞이 마라톤",
      "shortName": "안양천 새봄맞이",
      "en": "Anyangcheon Spring Marathon",
      "flag": "🇰🇷",
      "region": "kr",
      "city": "서울",
      "country": "대한민국",
      "tier": "지역 대회",
      "label": "Local",
      "date": "2027-03-06",
      "startTime": "09:00",
      "venue": "신정교 하부 영롱이 억새구장",
      "courses": [
        "하프",
        "10K",
        "5K"
      ],
      "bikePath": "unknown",
      "bikePathNote": "안양천 하천변 코스 · 노면 미확인",
      "bikePathSource": "코스도 미공개 · 자전거도로 포함 여부 확인 불가",
      "fees": [
        [
          "하프",
          "50,000원"
        ],
        [
          "10km",
          "50,000원"
        ],
        [
          "5km",
          "50,000원"
        ]
      ],
      "officialUrl": "http://new-spring.kr/",
      "officialLabel": "new-spring.kr",
      "summary": "봄 시즌을 여는 안양천 3월 대회. 하프·10km·5km 모두 참가비가 같습니다.",
      "regs": [
        {
          "course": "하프 · 10K · 5K",
          "label": "접수",
          "start": "2026-12-01T10:00",
          "end": "2027-02-28T23:59",
          "note": "2.28까지 · 조기 마감될 수 있음"
        }
      ],
      "notes": [
        "2027년 3월 6일(토) 09:00 출발, 서울 영등포구 신정교 하부 영롱이 억새구장입니다.",
        "접수는 2027.02.28까지이며 일찍 마감될 수 있습니다.",
        "하프·10km·5km 모두 50,000원이고 전 종목 기록칩이 제공됩니다."
      ]
    },
    {
      "id": "ahn-junggeun-2027",
      "name": "제15회 안중근 평화 마라톤",
      "shortName": "안중근 평화 마라톤",
      "en": "Ahn Jung-geun Peace Marathon",
      "flag": "🇰🇷",
      "region": "kr",
      "city": "서울",
      "country": "대한민국",
      "tier": "지역 대회",
      "label": "Local",
      "date": "2027-03-07",
      "startTime": "08:00",
      "venue": "여의도한강공원 물빛광장",
      "courses": [
        "하프",
        "10K",
        "5K"
      ],
      "bikePath": "unknown",
      "bikePathNote": "여의도 한강공원 일원 · 노면 미확인",
      "bikePathSource": "코스도 미공개 · 자전거도로 포함 여부 확인 불가",
      "fees": [
        [
          "하프",
          "50,000원"
        ],
        [
          "10km",
          "50,000원"
        ],
        [
          "5km",
          "50,000원"
        ]
      ],
      "officialUrl": "https://ajgrun.kr/",
      "officialLabel": "ajgrun.kr",
      "summary": "여의도 한강공원에서 열리는 3·1절 시즌 평화 마라톤. 하프·10km·5km.",
      "regs": [
        {
          "course": "하프 · 10K · 5K",
          "label": "접수",
          "start": "2026-12-01T10:00",
          "end": "2027-02-28T23:59",
          "note": "2.28까지"
        }
      ],
      "notes": [
        "2027년 3월 7일(일) 08:00 출발, 서울 여의도한강공원 물빛광장입니다.",
        "접수는 2027.02.28까지입니다.",
        "하프·10km·5km 모두 50,000원이고 전 종목 기록칩이 제공됩니다."
      ]
    },
    {
      "id": "muju-firefly-2027",
      "name": "2027 무주 반딧불 하프마라톤대회",
      "shortName": "무주 반딧불",
      "en": "Muju Firefly Half Marathon",
      "flag": "🇰🇷",
      "region": "kr",
      "city": "무주",
      "country": "대한민국",
      "tier": "전마협",
      "label": "KMA",
      "date": "2027-03-07",
      "startTime": "08:30",
      "venue": "무주 등나무운동장",
      "courses": [
        "하프",
        "10K",
        "5K"
      ],
      "bikePath": "unknown",
      "bikePathNote": "무주 등나무운동장 일원 도로 · 노면 미확인",
      "bikePathSource": "코스 상세 미확인(전마협 접수처 안내)",
      "fees": [
        [
          "하프",
          "50,000원"
        ],
        [
          "10km",
          "50,000원"
        ],
        [
          "5km",
          "35,000원"
        ]
      ],
      "officialUrl": "https://mara1080.com/event/6b68a627-24cf-4844-ac1d-9358b2a54227",
      "officialLabel": "mara1080.com (전마협)",
      "summary": "전북 무주 등나무운동장에서 열리는 봄 대회. 하프·10km·5km, 정원 3,000명.",
      "regs": [
        {
          "course": "하프 · 10K · 5K",
          "label": "접수",
          "start": "2026-10-12T10:00",
          "end": null,
          "note": "3,000명(입금 기준) · 최종 마감일은 공지사항"
        }
      ],
      "notes": [
        "2027년 3월 7일(일) 08:30 출발, 전북 무주 등나무운동장입니다.",
        "정원은 3,000명(입금 기준)이고, 최종 마감일은 공지사항으로 안내됩니다.",
        "참가비는 하프·10km 50,000원 · 5km 35,000원(무주군민 25,000원)입니다."
      ]
    },
    {
      "id": "bucheon-10k-2027",
      "name": "2027 부천국제 10km 로드레이스",
      "shortName": "부천국제 10km",
      "en": "Bucheon International 10K Road Race",
      "flag": "🇰🇷",
      "region": "kr",
      "city": "부천",
      "country": "대한민국",
      "tier": "국내 주요",
      "label": "Local Major",
      "date": "2027-03-07",
      "startTime": "08:00",
      "venue": "부천시청 · 부천중앙공원 ~ 심곡천 일원",
      "courses": [
        "10K",
        "3.5K"
      ],
      "bikePath": "road",
      "bikePathNote": "부천 도심 차없는거리 코스",
      "bikePathSource": "공식 홈페이지 코스 안내(부천중앙공원~심곡천 일원 도심 도로)",
      "fees": [
        [
          "10km",
          "50,000원"
        ],
        [
          "3.5km",
          "40,000원"
        ]
      ],
      "officialUrl": "https://bskrun.co.kr/",
      "officialLabel": "bskrun.co.kr",
      "summary": "부천 도심에서 열리는 국제 10km 로드레이스. 10km는 기록증으로 출발 그룹을 배정합니다.",
      "regs": [
        {
          "course": "10K · 3.5K",
          "label": "접수",
          "start": "2026-11-09T10:00",
          "end": "2027-01-06T16:00",
          "note": "10,000명 선착순 · 1.06(수) 16:00 마감"
        }
      ],
      "notes": [
        "2027년 3월 7일(일) 08:00 출발, 경기 부천시청·부천중앙공원~심곡천 일원입니다.",
        "접수는 2026.11.09 ~ 2027.01.06 16:00, 10,000명 선착순입니다.",
        "참가비는 10km 50,000원 · 3.5km 건강달리기 40,000원입니다.",
        "10km는 기록증으로 출발 그룹(S~E)을 배정하고, 기록증이 없으면 하위 그룹에서 출발합니다."
      ]
    },
    {
      "id": "geumsan-ginseng-2027",
      "name": "2027 금산 인삼 웰빙 마라톤대회",
      "shortName": "금산 인삼 웰빙",
      "en": "Geumsan Ginseng Wellbeing Marathon",
      "flag": "🇰🇷",
      "region": "kr",
      "city": "금산",
      "country": "대한민국",
      "tier": "전마협",
      "label": "KMA",
      "date": "2027-03-13",
      "startTime": "09:00",
      "venue": "금산인삼엑스포 주차장",
      "courses": [
        "하프",
        "10K",
        "5K"
      ],
      "bikePath": "unknown",
      "bikePathNote": "금산 인삼엑스포 일원 도로 · 노면 미확인",
      "bikePathSource": "코스 상세 미확인(전마협 접수처 안내)",
      "fees": [
        [
          "하프",
          "50,000원"
        ],
        [
          "10km",
          "50,000원"
        ],
        [
          "5km",
          "40,000원"
        ]
      ],
      "officialUrl": "https://mara1080.com/event/6397382b-be8d-4aee-b724-68f9fad03f29",
      "officialLabel": "mara1080.com (전마협)",
      "summary": "금산 인삼엑스포 주차장에서 열리는 전마협 3월 대회. 하프·10km·5km, 정원 3,000명.",
      "regs": [
        {
          "course": "하프 · 10K · 5K",
          "label": "접수",
          "start": "2026-10-12T10:00",
          "end": null,
          "note": "3,000명(입금 기준) · 최종 마감일은 공지사항"
        }
      ],
      "notes": [
        "2027년 3월 13일(토) 09:00 출발, 충남 금산 인삼엑스포 주차장입니다.",
        "정원은 3,000명(입금 기준)이고, 최종 마감일은 공지사항으로 안내됩니다.",
        "참가비는 하프·10km 50,000원 · 5km 40,000원(금산군민 15,000원)입니다."
      ]
    },
    {
      "id": "busan-dadaepo-2027",
      "name": "2027 부산 다대포 마라톤",
      "shortName": "부산 다대포",
      "en": "Busan Dadaepo Marathon",
      "flag": "🇰🇷",
      "region": "kr",
      "city": "부산",
      "country": "대한민국",
      "tier": "국내 주요",
      "label": "Local Major",
      "date": "2027-03-14",
      "startTime": "08:00",
      "venue": "다대포해수욕장 일원",
      "courses": [
        "하프",
        "10K",
        "5K"
      ],
      "bikePath": "unknown",
      "bikePathNote": "다대포 해안·도심 도로 · 노면 미확인",
      "bikePathSource": "코스 상세 미확인(해변공원 도로 앞 집결·도착)",
      "fees": [
        [
          "하프",
          "60,000원"
        ],
        [
          "10km",
          "50,000원"
        ],
        [
          "5km",
          "40,000원"
        ]
      ],
      "officialUrl": "https://dadaeporun.kr/",
      "officialLabel": "dadaeporun.kr",
      "summary": "부산 다대포해수욕장에서 봄바다를 배경으로 열리는 대회. 하프·10km·5km.",
      "regs": [
        {
          "course": "하프 · 10K · 5K",
          "label": "1차 접수",
          "start": "2026-11-17T10:00",
          "end": "2026-12-04T23:59",
          "note": "선착순 마감"
        },
        {
          "course": "하프 · 10K · 5K",
          "label": "추가 접수",
          "start": "2026-12-07T15:00",
          "end": null,
          "note": "취소·미입금분 추가 접수 · 선착순"
        }
      ],
      "notes": [
        "2027년 3월 14일(일) 08:00 집결, 부산 다대포해수욕장 일원입니다.",
        "1차 접수는 2026.11.17~12.04에 마감됐고, 12.07 15:00부터 추가 접수를 받습니다(선착순).",
        "참가비는 하프 60,000원 · 10km 50,000원 · 5km 40,000원입니다.",
        "하프는 만 18세 이상만 참가할 수 있고, 30명 이상 단체에는 동호회 텐트를 제공합니다."
      ]
    },
    {
      "id": "icheon-ceramic-2027",
      "name": "제28회 이천 도자기 마라톤대회",
      "shortName": "이천 도자기",
      "en": "Icheon Ceramic Marathon",
      "flag": "🇰🇷",
      "region": "kr",
      "city": "이천",
      "country": "대한민국",
      "tier": "국내 주요",
      "label": "Local Major",
      "date": "2027-03-14",
      "startTime": "08:30",
      "venue": "이천종합운동장",
      "courses": [
        "하프",
        "10K",
        "5K"
      ],
      "bikePath": "unknown",
      "bikePathNote": "이천 시내 도로 · 노면 미확인",
      "bikePathSource": "코스 상세 미확인(전마협 접수처 안내)",
      "fees": [
        [
          "하프",
          "50,000원"
        ],
        [
          "10km",
          "50,000원"
        ],
        [
          "5km",
          "35,000원"
        ]
      ],
      "officialUrl": "https://mara1080.com/event/2b3a03c4-4fc6-4d34-8a33-2449fafcaa23",
      "officialLabel": "mara1080.com (전마협)",
      "summary": "이천종합운동장에서 열리는 도자기 축제 연계 대회. 하프·10km·5km, 정원 6,000명.",
      "regs": [
        {
          "course": "하프 · 10K · 5K",
          "label": "접수",
          "start": "2026-11-23T10:00",
          "end": "2027-01-05T23:59",
          "note": "선착순 6,000명(신청·입금) · 1.05 마감 예정"
        }
      ],
      "notes": [
        "2027년 3월 14일(일) 08:30 출발, 경기 이천종합운동장입니다.",
        "접수는 2026.11.23 ~ 2027.01.05, 선착순 6,000명입니다.",
        "참가비는 하프·10km 50,000원 · 5km 35,000원(이천시민 25,000원)입니다."
      ]
    },
    {
      "id": "youth-race-2027",
      "name": "제2회 청춘레이스",
      "shortName": "청춘레이스",
      "en": "Youth Race",
      "flag": "🇰🇷",
      "region": "kr",
      "city": "서울",
      "country": "대한민국",
      "tier": "지역 대회",
      "label": "Local",
      "date": "2027-03-14",
      "startTime": "09:00",
      "venue": "우이천 다목적광장",
      "courses": [
        "하프",
        "10K",
        "5K"
      ],
      "bikePath": "unknown",
      "bikePathNote": "우이천 하천변 코스 · 노면 미확인",
      "bikePathSource": "코스도 미공개 · 자전거도로 포함 여부 확인 불가",
      "fees": [
        [
          "하프",
          "50,000원"
        ],
        [
          "10km",
          "50,000원"
        ],
        [
          "5km",
          "50,000원"
        ]
      ],
      "officialUrl": "https://youngrace.kr/",
      "officialLabel": "youngrace.kr",
      "summary": "성북구 우이천 다목적광장에서 열리는 3월 대회. 하프·10km·5km.",
      "regs": [
        {
          "course": "하프 · 10K · 5K",
          "label": "접수",
          "start": "2026-12-01T10:00",
          "end": "2027-03-07T23:59",
          "note": "3.07까지 · 조기 마감될 수 있음"
        }
      ],
      "notes": [
        "2027년 3월 14일(일) 09:00 출발, 서울 성북구 우이천 다목적광장입니다.",
        "접수는 2027.03.07까지이며 일찍 마감될 수 있습니다.",
        "하프·10km·5km 모두 50,000원입니다."
      ]
    },
    {
      "id": "seongju-melon-2027",
      "name": "2027 성주참외 전국마라톤",
      "shortName": "성주참외마라톤",
      "en": "Seongju Melon Marathon",
      "flag": "🇰🇷",
      "region": "kr",
      "city": "성주",
      "country": "대한민국",
      "tier": "지역 대회",
      "label": "Local",
      "date": "2027-03-14",
      "startTime": null,
      "venue": "성주별고을운동장",
      "courses": [
        "하프",
        "30K",
        "10K",
        "5K"
      ],
      "bikePath": "unknown",
      "bikePathNote": "성주 일원 도로 · 노면 미확인",
      "bikePathSource": "코스 상세 미확인(대회 공지 전)",
      "fees": [
        [
          "30km",
          "40,000원"
        ],
        [
          "하프",
          "40,000원"
        ],
        [
          "10km",
          "40,000원"
        ],
        [
          "5km",
          "25,000원"
        ]
      ],
      "officialUrl": "http://sjmelon.kr/",
      "officialLabel": "sjmelon.kr",
      "summary": "경북 성주별고을운동장에서 열리는 참외 축제 연계 대회. 하프·30km·10km·5km.",
      "regs": [],
      "notes": [
        "2027년 3월 14일(일), 경북 성주별고을운동장입니다.",
        "2027 접수는 2026년 12월 중 열릴 예정이고, 시작일은 아직 공지되지 않았습니다.",
        "참가비는 2026 대회 기준 30km·하프·10km 40,000원 · 5km 25,000원(관내 15,000원)입니다."
      ],
      "statusFixed": "upcoming",
      "regHint": "2026.12 접수 예정 · 시작일 공지 전"
    },
    {
      "id": "kdj-peace-2027",
      "name": "제12회 김대중 평화 마라톤",
      "shortName": "김대중 평화 마라톤",
      "en": "Kim Dae-jung Peace Marathon",
      "flag": "🇰🇷",
      "region": "kr",
      "city": "서울",
      "country": "대한민국",
      "tier": "지역 대회",
      "label": "Local",
      "date": "2027-03-27",
      "startTime": "08:00",
      "venue": "뚝섬한강공원 수변무대",
      "courses": [
        "하프",
        "10K",
        "5K"
      ],
      "bikePath": "unknown",
      "bikePathNote": "뚝섬한강공원 일원 · 노면 미확인",
      "bikePathSource": "코스도 미공개 · 자전거도로 포함 여부 확인 불가",
      "fees": [
        [
          "하프",
          "50,000원"
        ],
        [
          "10km",
          "50,000원"
        ],
        [
          "5km",
          "50,000원"
        ]
      ],
      "officialUrl": "http://kdjrun.kr/",
      "officialLabel": "kdjrun.kr",
      "summary": "김대중재단이 뚝섬한강공원에서 여는 평화 마라톤. 하프·10km·5km.",
      "regs": [
        {
          "course": "하프 · 10K · 5K",
          "label": "접수",
          "start": "2026-12-01T10:00",
          "end": "2027-03-21T23:59",
          "note": "3.21까지"
        }
      ],
      "notes": [
        "2027년 3월 27일(토) 08:00 출발, 서울 뚝섬한강공원 수변무대입니다.",
        "접수는 2027.03.21까지입니다.",
        "하프·10km·5km 모두 50,000원입니다."
      ]
    },
    {
      "id": "taehwagang-2027",
      "name": "제24회 태화강 국제마라톤",
      "shortName": "태화강 국제마라톤",
      "en": "Taehwagang International Marathon",
      "flag": "🇰🇷",
      "region": "kr",
      "city": "울산",
      "country": "대한민국",
      "tier": "국내 주요",
      "label": "Local Major",
      "date": "2027-03-27",
      "startTime": "08:20",
      "venue": "태화강국가정원 야외공연장",
      "courses": [
        "풀",
        "하프",
        "10K",
        "5K"
      ],
      "bikePath": "unknown",
      "bikePathNote": "태화강 국가정원 일원 도로 · 노면 미확인",
      "bikePathSource": "코스 상세 미확인(태화강 일원 코스)",
      "fees": [
        [
          "풀",
          "45,000원"
        ],
        [
          "하프",
          "40,000원"
        ],
        [
          "10km",
          "40,000원"
        ],
        [
          "5km",
          "20,000원"
        ]
      ],
      "officialUrl": "https://www.ulsanmaeilmara.com/",
      "officialLabel": "ulsanmaeilmara.com",
      "summary": "울산 태화강 국가정원에서 열리는 지역 대표 풀코스 대회. 풀·하프·10km·5km.",
      "regs": [
        {
          "course": "풀 · 하프 · 10K · 5K",
          "label": "접수",
          "start": "2027-01-01T00:00",
          "end": "2027-02-21T23:59",
          "note": "2027.01.01~02.21 · 새 접수 사이트에서 진행"
        }
      ],
      "notes": [
        "2027년 3월 27일(토) 08:20 풀 출발, 울산 태화강 국가정원 야외공연장입니다.",
        "출발은 풀 08:20 · 하프 08:30 · 10km 08:40 · 5km 08:50입니다.",
        "접수는 2027.01.01 ~ 02.21이며, 새로 만든 접수 누리집에서 진행될 예정입니다.",
        "참가비는 풀 45,000원 · 하프·10km 40,000원 · 5km 20,000원(초등학생 무료)입니다.",
        "풀·하프는 만 20세 이상만 참가할 수 있습니다."
      ]
    },
    {
      "id": "yeonggwang-2027",
      "name": "제3회 영광 광풍 마라톤대회",
      "shortName": "영광 광풍 마라톤",
      "en": "Yeonggwang Gwangpung Marathon",
      "flag": "🇰🇷",
      "region": "kr",
      "city": "영광",
      "country": "대한민국",
      "tier": "지역 대회",
      "label": "Local",
      "date": "2027-03-28",
      "startTime": null,
      "venue": "영광스포디움",
      "courses": [
        "하프",
        "10K",
        "5K"
      ],
      "bikePath": "unknown",
      "bikePathNote": "영광스포디움 일원 도로 · 노면 미확인",
      "bikePathSource": "코스 상세 미확인(전마협 접수처 안내)",
      "fees": [],
      "officialUrl": "https://mara1080.com/event/92394e8e-a27c-4c3a-b286-7233340a9e7a",
      "officialLabel": "mara1080.com (전마협)",
      "summary": "전남 영광스포디움에서 열리는 봄 대회. 하프·10km·5km.",
      "regs": [
        {
          "course": "하프 · 10K · 5K",
          "label": "접수",
          "start": "2026-09-17T10:00",
          "end": "2026-12-31T23:59",
          "note": "2026.12.31 마감"
        }
      ],
      "notes": [
        "2027년 3월 28일(일), 전남 영광스포디움입니다.",
        "접수는 2026.09.17 ~ 12.31입니다.",
        "출발 시각과 참가비는 전마협 접수처 공지에서 확인하세요."
      ]
    },
    {
      "id": "burningrun-2027",
      "name": "버닝런 2027",
      "shortName": "버닝런",
      "en": "Burning Run 2027",
      "flag": "🇰🇷",
      "region": "kr",
      "city": "서울",
      "country": "대한민국",
      "tier": "지역 대회",
      "label": "Local",
      "date": "2027-04-03",
      "startTime": "08:30",
      "venue": "여의도한강공원 너른들판",
      "courses": [
        "10K",
        "7K",
        "5K"
      ],
      "bikePath": "unknown",
      "bikePathNote": "여의도 한강공원 일원 · 노면 미확인",
      "bikePathSource": "코스도 미공개 · 자전거도로 포함 여부 확인 불가",
      "fees": [
        [
          "10km",
          "50,000원"
        ],
        [
          "7km",
          "47,500원"
        ],
        [
          "5km",
          "45,000원"
        ]
      ],
      "officialUrl": "http://www.burningrun.co.kr/",
      "officialLabel": "burningrun.co.kr",
      "summary": "여의도 너른들판에서 열리는 봄 러닝 축제. 10km·7km·5km.",
      "regs": [
        {
          "course": "10K · 7K · 5K",
          "label": "접수",
          "start": "2027-01-04T10:00",
          "end": "2027-03-02T14:00",
          "note": "2027.01.04 10:00 ~ 03.02 14:00 · 선착순"
        }
      ],
      "notes": [
        "2027년 4월 3일(토) 08:30 출발, 서울 여의도한강공원 너른들판(물빛무대 앞)입니다.",
        "접수는 2027.01.04 10:00 ~ 03.02 14:00, 선착순입니다.",
        "참가비는 10km 50,000원 · 7km 47,500원 · 5km 45,000원입니다."
      ]
    },
    {
      "id": "yeongju-sobaek-2027",
      "name": "2027 영주소백산마라톤대회",
      "shortName": "영주소백산마라톤",
      "en": "Yeongju Sobaeksan Marathon",
      "flag": "🇰🇷",
      "region": "kr",
      "city": "영주",
      "country": "대한민국",
      "tier": "국내 주요",
      "label": "Local Major",
      "date": "2027-04-04",
      "startTime": "08:30",
      "venue": "영주시민운동장",
      "courses": [
        "풀",
        "하프",
        "10K",
        "5K"
      ],
      "bikePath": "unknown",
      "bikePathNote": "영주 시내 도로 · 노면 미확인",
      "bikePathSource": "코스 상세 미확인(공식 홈페이지 코스 안내)",
      "fees": [
        [
          "풀",
          "60,000원"
        ],
        [
          "하프",
          "50,000원"
        ],
        [
          "10km",
          "40,000원"
        ],
        [
          "5km",
          "30,000원"
        ]
      ],
      "officialUrl": "https://www.sobaekmarathon.go.kr/yeongju/",
      "officialLabel": "sobaekmarathon.go.kr",
      "summary": "경북 영주시민운동장에서 열리는 봄 풀코스 대회. 풀·하프·10km·5km, 정원 15,000명.",
      "regs": [
        {
          "course": "풀 · 하프 · 10K · 5K",
          "label": "접수",
          "start": "2026-11-23T10:00",
          "end": null,
          "note": "종목별 선착순 15,000명 · 마감일 공지 없음"
        }
      ],
      "notes": [
        "2027년 4월 4일(일) 08:30 출발, 경북 영주시민운동장입니다.",
        "출발은 풀 08:30 · 하프 08:40 · 10km 08:50 · 5km 09:00입니다.",
        "접수는 2026.11.23부터 종목별 선착순 15,000명이고, 마감 날짜는 따로 공지되지 않았습니다.",
        "참가비는 풀 60,000원 · 하프 50,000원 · 10km 40,000원 · 5km 30,000원입니다."
      ]
    },
    {
      "id": "worldrun-festa-2027",
      "name": "2027 월드런 마라톤 페스타",
      "shortName": "월드런 마라톤 페스타",
      "en": "World Run Marathon Festa",
      "flag": "🇰🇷",
      "region": "kr",
      "city": "금산",
      "country": "대한민국",
      "tier": "전마협",
      "label": "KMA",
      "date": "2027-04-10",
      "startTime": "08:00",
      "venue": "금산 인삼 엑스포 광장",
      "courses": [
        "풀",
        "하프",
        "10K",
        "4K"
      ],
      "bikePath": "unknown",
      "bikePathNote": "금산 인삼엑스포 광장 일원 도로 · 노면 미확인",
      "bikePathSource": "코스 상세 미확인(전마협 접수처 안내)",
      "fees": [
        [
          "풀",
          "55,000원"
        ],
        [
          "하프",
          "50,000원"
        ],
        [
          "10km",
          "50,000원"
        ],
        [
          "4km",
          "35,000원"
        ]
      ],
      "officialUrl": "https://mara1080.com/event/3dfc6737-6633-40a0-bffb-0d07c69d638a",
      "officialLabel": "mara1080.com (전마협)",
      "summary": "금산 인삼 엑스포 광장에서 열리는 전마협 봄 페스타. 풀·하프·10km·4km, 정원 3,000명.",
      "regs": [
        {
          "course": "풀 · 하프 · 10K · 4K",
          "label": "접수",
          "start": "2026-12-01T10:00",
          "end": null,
          "note": "3,000명 입금 기준 · 마감일 공지 없음"
        }
      ],
      "notes": [
        "2027년 4월 10일(토) 08:00 출발, 충남 금산 인삼 엑스포 광장입니다.",
        "정원은 3,000명(입금 기준)이고, 마감 날짜는 공식 공지에 없습니다.",
        "참가비는 풀 55,000원 · 하프·10km 50,000원 · 4km 35,000원입니다.",
        "전 종목 공통 프리미엄(149,000원) 참가 옵션도 있습니다."
      ]
    },
    {
      "id": "seongnam-run-2027",
      "name": "2027 성남 런 페스티벌",
      "shortName": "성남 런 페스티벌",
      "en": "Seongnam Run Festival",
      "flag": "🇰🇷",
      "region": "kr",
      "city": "성남",
      "country": "대한민국",
      "tier": "지역 대회",
      "label": "Local",
      "date": "2027-04-10",
      "startTime": "08:00",
      "venue": "탄천종합운동장",
      "courses": [
        "10K",
        "5K"
      ],
      "bikePath": "unknown",
      "bikePathNote": "탄천 일원 코스 · 노면 미확인",
      "bikePathSource": "코스도 미공개 · 자전거도로 포함 여부 확인 불가",
      "fees": [
        [
          "10km",
          "50,000원"
        ],
        [
          "5km",
          "50,000원"
        ]
      ],
      "officialUrl": "https://snrun.co.kr/",
      "officialLabel": "snrun.co.kr",
      "summary": "성남 탄천종합운동장에서 열리는 봄 러닝 축제. 10km·5km, 정원 5,000명.",
      "regs": [
        {
          "course": "10K · 5K",
          "label": "접수",
          "start": "2026-12-22T00:00",
          "end": "2027-02-15T23:59",
          "note": "선착순 5,000명 · 2027.02.15 마감"
        }
      ],
      "notes": [
        "2027년 4월 10일(토) 08:00 출발, 경기 성남 탄천종합운동장입니다.",
        "접수는 2026.12.22 ~ 2027.02.15, 선착순 5,000명입니다.",
        "참가비는 10km·5km 모두 50,000원이고 기록칩이 제공됩니다."
      ]
    },
    {
      "id": "anyangcheon-cherry-2027",
      "name": "2027 안양천 벚꽃 마라톤",
      "shortName": "안양천 벚꽃 마라톤",
      "en": "Anyangcheon Cherry Blossom Marathon",
      "flag": "🇰🇷",
      "region": "kr",
      "city": "서울",
      "country": "대한민국",
      "tier": "지역 대회",
      "label": "Local",
      "date": "2027-04-11",
      "startTime": "09:00",
      "venue": "안양천 영롱이 억새구장",
      "courses": [
        "하프",
        "10K",
        "5K"
      ],
      "bikePath": "unknown",
      "bikePathNote": "안양천 하천변 코스 · 노면 미확인",
      "bikePathSource": "코스도 미공개 · 자전거도로 포함 여부 확인 불가",
      "fees": [
        [
          "하프",
          "50,000원"
        ],
        [
          "10km",
          "50,000원"
        ],
        [
          "5km",
          "50,000원"
        ]
      ],
      "officialUrl": "http://flowerrun.kr/",
      "officialLabel": "flowerrun.kr",
      "summary": "벚꽃 시즌 안양천에서 열리는 4월 대회. 하프·10km·5km.",
      "regs": [
        {
          "course": "하프 · 10K · 5K",
          "label": "접수",
          "start": "2026-12-01T10:00",
          "end": "2027-04-04T23:59",
          "note": "4.04까지"
        }
      ],
      "notes": [
        "2027년 4월 11일(일) 09:00 출발, 서울 영등포구 안양천 영롱이 억새구장입니다.",
        "접수는 2027.04.04까지입니다.",
        "하프·10km·5km 모두 50,000원입니다."
      ]
    },
    {
      "id": "oceanview-gijang-2027",
      "name": "제9회 오션뷰 기장바다마라톤",
      "shortName": "오션뷰 기장바다",
      "en": "Ocean View Gijang Sea Marathon",
      "flag": "🇰🇷",
      "region": "kr",
      "city": "부산",
      "country": "대한민국",
      "tier": "국내 주요",
      "label": "Local Major",
      "date": "2027-04-18",
      "startTime": null,
      "venue": "오시리아 일원 (용궁사입구 삼거리 출발·도착)",
      "courses": [
        "하프",
        "10K",
        "3K"
      ],
      "bikePath": "unknown",
      "bikePathNote": "오시리아 해안 도로 · 노면 미확인",
      "bikePathSource": "코스 상세 미확인(해안도로 코스)",
      "fees": [
        [
          "하프",
          "60,000원"
        ],
        [
          "10km",
          "60,000원"
        ],
        [
          "3km",
          "50,000원"
        ]
      ],
      "officialUrl": "https://badarun.co.kr/",
      "officialLabel": "badarun.co.kr",
      "summary": "부산 오시리아 해안도로를 달리는 대회. 하프·10km·3km 슬로조깅, 정원 9,500명.",
      "regs": [
        {
          "course": "하프 · 10K · 3K",
          "label": "접수",
          "start": "2026-11-01T10:00",
          "end": null,
          "note": "정원 9,500명 · 마감일 공지 전"
        }
      ],
      "notes": [
        "2027년 4월 18일(일), 부산 오시리아 일원(용궁사입구 삼거리 출발·도착)입니다.",
        "정원은 하프 2,700명 · 10km 6,000명 · 3km 800명이고, 접수는 2026.11.01부터입니다.",
        "하프는 컷오프 2시간 20분, 10km는 1시간 30분 기준으로 참가 자격을 확인합니다.",
        "참가비는 하프·10km 60,000원 · 3km 50,000원입니다."
      ]
    },
    {
      "id": "nanum-yongin-2027",
      "name": "2027 나눔 레이스 인 용인",
      "shortName": "나눔 레이스 인 용인",
      "en": "Nanum Race in Yongin",
      "flag": "🇰🇷",
      "region": "kr",
      "city": "용인",
      "country": "대한민국",
      "tier": "지역 대회",
      "label": "Local",
      "date": "2027-04-18",
      "startTime": "08:00",
      "venue": "세리박위드용인 정문 앞 도로",
      "courses": [
        "15K",
        "10K",
        "5K"
      ],
      "bikePath": "unknown",
      "bikePathNote": "경안천 인근 도로 · 노면 미확인",
      "bikePathSource": "코스도 미공개 · 자전거도로 포함 여부 확인 불가",
      "fees": [
        [
          "15km",
          "60,000원"
        ],
        [
          "10km",
          "50,000원"
        ],
        [
          "5km",
          "45,000원"
        ]
      ],
      "officialUrl": "https://nanumrun.or.kr/",
      "officialLabel": "nanumrun.or.kr",
      "summary": "경기 용인 세리박위드용인 앞 도로에서 열리는 나눔 레이스. 15km·10km·5km.",
      "regs": [
        {
          "course": "15K · 10K · 5K",
          "label": "접수",
          "start": "2026-11-27T10:00",
          "end": "2026-12-15T23:59",
          "note": "선착순 · 12.15 마감"
        }
      ],
      "notes": [
        "2027년 4월 18일(일) 08:00 출발, 경기 용인 세리박위드용인 정문 앞 도로입니다.",
        "접수는 2026.11.27 ~ 12.15, 선착순 마감입니다.",
        "참가비는 15km 60,000원 · 10km 50,000원 · 5km 45,000원입니다."
      ]
    },
    {
      "id": "tongil-pohang-2027",
      "name": "2027 통일기원포항마라톤",
      "shortName": "통일기원포항마라톤",
      "en": "Unification Pohang Marathon",
      "flag": "🇰🇷",
      "region": "kr",
      "city": "포항",
      "country": "대한민국",
      "tier": "국내 주요",
      "label": "Local Major",
      "date": "2027-04-25",
      "startTime": "08:00",
      "venue": "포항종합운동장",
      "courses": [
        "하프",
        "10K",
        "5K"
      ],
      "bikePath": "unknown",
      "bikePathNote": "포항 강변·해변 도로 · 노면 미확인",
      "bikePathSource": "주최 소개 '강변·해변을 달리는 코스' · 노면 확인 불가",
      "fees": [
        [
          "하프",
          "40,000원"
        ]
      ],
      "officialUrl": "http://www.phrun.co.kr/",
      "officialLabel": "phrun.co.kr",
      "summary": "민주평통포항시협의회가 여는 4월 대회. 하프·10km·5km와 장애인 5km.",
      "regs": [
        {
          "course": "하프 · 10K · 5K",
          "label": "접수",
          "start": "2026-12-17T00:00",
          "end": "2027-01-31T23:59",
          "note": "접수 시작일은 12.01~12.20으로 공지별 표기가 다름 · 공식 접수처 확인"
        }
      ],
      "notes": [
        "2027년 4월 25일(일) 08:00 출발, 경북 포항종합운동장입니다.",
        "접수 마감은 2027.01.31이고, 시작일은 자료마다 12.01~12.20으로 다르게 표기돼 있습니다.",
        "하프 참가비는 40,000원이며, 다른 종목 참가비는 접수처에서 확인하세요.",
        "2027 안내는 대회 목록 기준이고, 공식 홈페이지에는 아직 2027 공지가 올라오지 않았습니다."
      ]
    },
    {
      "id": "seoul-citizen-2027",
      "name": "소아암환우돕기 제24회 서울시민마라톤",
      "shortName": "서울시민마라톤",
      "en": "Seoul Citizens Marathon",
      "flag": "🇰🇷",
      "region": "kr",
      "city": "서울",
      "country": "대한민국",
      "tier": "지역 대회",
      "label": "Local",
      "date": "2027-05-16",
      "startTime": "08:00",
      "venue": "여의도 한강공원 물빛광장",
      "courses": [
        "하프",
        "10K",
        "5K"
      ],
      "bikePath": "unknown",
      "bikePathNote": "여의도 한강공원 일원 · 노면 미확인",
      "bikePathSource": "코스도 미공개 · 자전거도로 포함 여부 확인 불가",
      "fees": [
        [
          "하프",
          "70,000원"
        ],
        [
          "10km",
          "60,000원"
        ],
        [
          "5km",
          "50,000원"
        ]
      ],
      "officialUrl": "http://soaam.runningdr.co.kr/",
      "officialLabel": "soaam.runningdr.co.kr",
      "summary": "소아암 환우를 돕는 자선 마라톤. 여의도 한강공원에서 하프·10km·5km·3km 걷기.",
      "regs": [
        {
          "course": "하프 · 10K · 5K",
          "label": "접수",
          "start": "2027-01-18T00:00",
          "end": "2027-03-30T23:59",
          "note": "선착순 3,000명 · 2027.01.18 접수 시작"
        }
      ],
      "notes": [
        "2027년 5월 16일(일) 08:00 출발, 서울 여의도 한강공원 물빛광장입니다.",
        "접수는 2027.01.18 ~ 03.30, 선착순 3,000명입니다.",
        "참가비는 하프 70,000원 · 10km 60,000원 · 5km 50,000원 · 3km 걷기 40,000원입니다."
      ]
    },
    {
      "id": "anyangcheon-rose-2027",
      "name": "2027 안양천 장미꽃 축제 마라톤",
      "shortName": "안양천 장미꽃",
      "en": "Anyangcheon Rose Festival Marathon",
      "flag": "🇰🇷",
      "region": "kr",
      "city": "서울",
      "country": "대한민국",
      "tier": "지역 대회",
      "label": "Local",
      "date": "2027-05-22",
      "startTime": "08:00",
      "venue": "신정교 하부 영롱이 억새구장",
      "courses": [
        "하프",
        "10K",
        "5K"
      ],
      "bikePath": "unknown",
      "bikePathNote": "안양천 하천변 코스 · 노면 미확인",
      "bikePathSource": "코스도 미공개 · 자전거도로 포함 여부 확인 불가",
      "fees": [
        [
          "하프",
          "50,000원"
        ],
        [
          "10km",
          "50,000원"
        ],
        [
          "5km",
          "50,000원"
        ]
      ],
      "officialUrl": "http://roserun.kr/",
      "officialLabel": "roserun.kr",
      "summary": "안양천 장미꽃 축제 시즌에 열리는 5월 대회. 하프·10km·5km.",
      "regs": [
        {
          "course": "하프 · 10K · 5K",
          "label": "접수",
          "start": "2026-12-01T10:00",
          "end": "2027-05-16T23:59",
          "note": "5.16까지"
        }
      ],
      "notes": [
        "2027년 5월 22일(토) 08:00 출발, 서울 영등포구 신정교 하부 영롱이 억새구장입니다.",
        "접수는 2027.05.16까지입니다.",
        "하프·10km·5km 모두 50,000원입니다."
      ]
    },
    {
      "id": "masters-half-2027",
      "name": "제4회 마스터즈 하프 마라톤",
      "shortName": "마스터즈 하프",
      "en": "Masters Half Marathon",
      "flag": "🇰🇷",
      "region": "kr",
      "city": "서울",
      "country": "대한민국",
      "tier": "지역 대회",
      "label": "Local",
      "date": "2027-05-23",
      "startTime": "08:00",
      "venue": "뚝섬한강공원 수변무대",
      "courses": [
        "하프",
        "10K",
        "5K"
      ],
      "bikePath": "unknown",
      "bikePathNote": "뚝섬한강공원 일원 · 노면 미확인",
      "bikePathSource": "코스도 미공개 · 자전거도로 포함 여부 확인 불가",
      "fees": [
        [
          "하프",
          "50,000원"
        ],
        [
          "10km",
          "50,000원"
        ],
        [
          "5km",
          "50,000원"
        ]
      ],
      "officialUrl": "http://mastershalf.kr/",
      "officialLabel": "mastershalf.kr",
      "summary": "마스터즈 러너를 위한 5월 하프 대회. 뚝섬한강공원에서 하프·10km·5km.",
      "regs": [
        {
          "course": "하프 · 10K · 5K",
          "label": "접수",
          "start": "2026-12-01T10:00",
          "end": "2027-05-16T23:59",
          "note": "5.16까지"
        }
      ],
      "notes": [
        "2027년 5월 23일(일) 08:00 출발, 서울 뚝섬한강공원 수변무대입니다.",
        "접수는 2027.05.16까지입니다.",
        "하프·10km·5km 모두 50,000원입니다."
      ]
    },
    {
      "id": "gyeongpo-2027",
      "name": "2027 경포마라톤대회",
      "shortName": "경포마라톤",
      "en": "Gyeongpo Marathon",
      "flag": "🇰🇷",
      "region": "kr",
      "city": "강릉",
      "country": "대한민국",
      "tier": "국내 주요",
      "label": "Local Major",
      "date": "2027-10-16",
      "startTime": "08:30",
      "venue": "강릉 경포해변 중앙광장",
      "courses": [
        "하프",
        "10K"
      ],
      "bikePath": "unknown",
      "bikePathNote": "경포해변·경포호 일원 도로 · 노면 미확인",
      "bikePathSource": "코스 상세 미확인(경포해변 중앙광장 출발·도착)",
      "fees": [],
      "officialUrl": "http://www.xn--289av7rnxbd06bmrc.com/",
      "officialLabel": "경포마라톤.com",
      "summary": "강원도민일보가 여는 가을 하프 대회. 경포해변 중앙광장에서 하프·10km.",
      "regs": [
        {
          "course": "하프 · 10K",
          "label": "접수",
          "start": "2027-06-14T10:00",
          "end": "2027-07-21T23:59",
          "note": "2027.06.14~07.21 · 하프 단체전 별도"
        }
      ],
      "notes": [
        "2027년 10월 16일(토) 08:30 출발, 강원 강릉 경포해변 중앙광장입니다.",
        "접수는 2027.06.14 ~ 07.21입니다.",
        "종목은 하프·10km와 하프 단체전입니다."
      ]
    },
    {
      "id": "gyeongju-cherry-2027",
      "name": "제34회 경주벚꽃마라톤",
      "shortName": "경주벚꽃마라톤",
      "en": "Gyeongju Cherry Blossom Marathon",
      "flag": "🇰🇷",
      "region": "kr",
      "city": "경주",
      "country": "대한민국",
      "tier": "국내 주요",
      "label": "Local Major",
      "date": "2027-04-03",
      "startTime": "08:00",
      "venue": "보덕동 행정복지센터 옆 헬기장 (경주 보문관광단지 일원)",
      "courses": [
        "하프",
        "10K",
        "5K"
      ],
      "bikePath": "unknown",
      "bikePathNote": "보문관광단지 일원 코스 · 노면 미확인",
      "bikePathSource": "코스 상세 미확인(2027 대회요강 미공개)",
      "fees": [
        [
          "하프",
          "50,000원"
        ],
        [
          "10km",
          "50,000원"
        ],
        [
          "5km",
          "30,000원"
        ]
      ],
      "officialUrl": "https://cherrymarathon.co.kr/",
      "officialLabel": "cherrymarathon.co.kr",
      "summary": "벚꽃 시즌 경주 보문관광단지 일원에서 열리는 제34회 대회. 하프·10km·5km(풀코스 없음).",
      "regs": [
        {
          "course": "하프",
          "label": "접수",
          "start": "2027-01-06T10:00",
          "end": null,
          "note": "선착순 4,000명 · 50,000원 · 결제 1.11(월) 10:00~1.13(수) 17:00 (미결제 시 자동 취소)"
        },
        {
          "course": "10K",
          "label": "접수",
          "start": "2027-01-07T10:00",
          "end": null,
          "note": "선착순 7,000명 · 50,000원 · 결제 1.11(월) 10:00~1.13(수) 17:00 (미결제 시 자동 취소)"
        },
        {
          "course": "5K",
          "label": "접수",
          "start": "2027-01-08T10:00",
          "end": null,
          "note": "선착순 4,000명 · 30,000원 · 결제 1.11(월) 10:00~1.13(수) 17:00 (미결제 시 자동 취소)"
        }
      ],
      "deadlines": [
        { "label": "참가비 결제 마감(1.11 10:00~1.13 17:00 · 미결제 시 자동 취소)", "at": "2027-01-13T17:00" }
      ],
      "notes": [
        "2027년 4월 3일(토) 08:00, 보덕동 행정복지센터 옆 헬기장(경주 보문관광단지 일원) 출발입니다.",
        "접수는 종목별 선착순으로 하프 2027.01.06(수) 10:00(4,000명) · 10K 2027.01.07(목) 10:00(7,000명) · 5K 2027.01.08(금) 10:00(4,000명), 총 15,000명입니다.",
        "참가비는 하프·10K 각 50,000원, 5K 30,000원(풀코스 없음)입니다.",
        "결제는 전 종목 2027.01.11(월) 10:00~01.13(수) 17:00이며, 기간 내 미결제 시 신청이 자동 취소됩니다. 결제 완료 후에는 종목을 변경할 수 없습니다.",
        "접수 완료·결제 완료 시 각각 안내 문자가 발송되고 최종 참가 여부는 결제 완료 후 확정됩니다. 문의 070-7725-6258 · admin@cherrymarathon.co.kr (사무국 10:00~18:00, 점심 12:00~13:00)."
      ]
    },
    /* ───────────────────── 해외 8대 메이저 (WMM) ───────────────────── */
    {
      id: "tokyo-2027",
      name: "도쿄마라톤",
      shortName: "도쿄마라톤",
      en: "Tokyo Marathon",
      flag: "🇯🇵",
      region: "world",
      city: "도쿄",
      country: "일본",
      tier: "메이저",
      label: "Abbott WMM",
      date: "2027-03-07",
      startTime: null,
      venue: "도쿄",
      courses: ["풀"],
      bikePath: "road",
      bikePathNote: "신주쿠~긴자 도심 대로",
      bikePathSource: "도쿄마라톤 공식 코스맵·코스 설명(주오도리·히비야도리 등 일반 도로)",
      fees: [],
      officialUrl: "https://www.marathon.tokyo",
      officialLabel: "marathon.tokyo",
      summary: "아시아 유일의 Abbott World Marathon Majors. 2027년 3월 7일(일) 개최.",
      statusFixed: "closed",
      regHint: "일반 추첨 마감 · 자선/여행사 엔트리만 가능",
      notes: [
        "2027년 3월 7일(일) 개최.",
        "일반 추첨 접수는 마감되었습니다.",
        "자선(Charity) 엔트리나 공식 여행사 패키지로만 참가할 수 있습니다.",
        "버추얼 도쿄 마라톤 2027은 2026.11.27 ~ 2027.01.31 접수 중입니다. 42.195km를 완주하면 2028 도쿄마라톤 출주권 100명 추첨에 응모됩니다."
      ]
    },
    {
      id: "boston-2027",
      name: "보스턴마라톤",
      shortName: "보스턴마라톤",
      en: "Boston Marathon",
      flag: "🇺🇸",
      region: "world",
      city: "보스턴",
      country: "미국",
      tier: "메이저",
      label: "Abbott WMM",
      date: "2027-04-19",
      startTime: null,
      venue: "보스턴",
      courses: ["풀"],
      bikePath: "road",
      bikePathNote: "Route 135 등 일반 도로",
      bikePathSource: "BAA 공식 코스맵(Route 135·Commonwealth Ave 등 포장 도로)",
      fees: [],
      officialUrl: "https://www.baa.org",
      officialLabel: "baa.org",
      summary: "세계에서 가장 오래된 연례 마라톤(1897~). 애국자의 날(Patriots' Day)에 열립니다.",
      statusFixed: "closed",
      regHint: "기준기록(BQ) 접수 마감",
      notes: [
        "2027년 4월 19일(월) 개최 — Patriots' Day.",
        "기준기록(BQ) 접수는 마감되었습니다.",
        "BQ를 충족해도 신청 순서에 따라 조기 마감될 수 있습니다."
      ]
    },
    {
      id: "london-2027",
      name: "런던마라톤",
      shortName: "런던마라톤",
      en: "TCS London Marathon",
      flag: "🇬🇧",
      region: "world",
      city: "런던",
      country: "영국",
      tier: "메이저",
      label: "Abbott WMM",
      date: "2027-04-24",
      endDate: "2027-04-25",
      startTime: null,
      venue: "런던",
      courses: ["풀"],
      bikePath: "road",
      bikePathNote: "그리니치~더몰 도심 도로",
      bikePathSource: "런던마라톤 공식 코스·도로통제 안내(Terrain: Road)",
      fees: [],
      officialUrl: "https://www.tcslondonmarathon.com",
      officialLabel: "tcslondonmarathon.com",
      summary: "2027년은 4월 24일(토)~25일(일) 이틀에 걸쳐 열립니다.",
      statusFixed: "closed",
      regHint: "일반 추첨 마감 · 자선 엔트리 가능",
      notes: [
        "2027년 4월 24일(토) ~ 25일(일) 개최.",
        "일반 추첨 접수는 마감되었습니다.",
        "자선 엔트리(Charity place)로 참가할 수 있습니다."
      ]
    },
    {
      id: "capetown-2027",
      name: "케이프타운마라톤",
      shortName: "케이프타운마라톤",
      en: "Cape Town Marathon",
      flag: "🇿🇦",
      region: "world",
      city: "케이프타운",
      country: "남아프리카공화국",
      tier: "메이저",
      label: "Abbott WMM",
      date: "2027-05-23",
      startTime: null,
      venue: "케이프타운",
      courses: ["풀"],
      bikePath: "road",
      bikePathNote: "시내·교외 아스팔트 도로",
      bikePathSource: "대회 코스 안내·러너 가이드(Terrain: Road/Asphalt)",
      fees: [],
      officialUrl: "https://www.capetownmarathon.com",
      officialLabel: "capetownmarathon.com",
      summary: "애보트 WMM 8대 메이저 중 하나. 2027년 5월 23일(일) 개최.",
      statusFixed: "closed",
      regHint: "추첨 마감",
      notes: [
        "2027년 5월 23일(일) 개최.",
        "애보트 WMM 8대 메이저에 포함된 대회입니다.",
        "추첨 접수는 마감되었습니다."
      ]
    },
    {
      id: "sydney-2027",
      name: "시드니마라톤",
      shortName: "시드니마라톤",
      en: "TCS Sydney Marathon",
      flag: "🇦🇺",
      region: "world",
      city: "시드니",
      country: "호주",
      tier: "메이저",
      label: "Abbott WMM",
      date: "2027-08-29",
      startTime: null,
      venue: "시드니",
      courses: ["풀"],
      bikePath: "included",
      bikePathNote: "무어파크 자전거도로 약 1km 경유",
      bikePathSource: "대회 공식 GPX 기반 코스 분석(무어파크 버스로·자전거도로→Driver Ave)·센트레니얼파크 순환로",
      fees: [],
      officialUrl: "https://www.tcssydneymarathon.com",
      officialLabel: "tcssydneymarathon.com",
      summary: "하버브리지와 오페라하우스를 지나는 코스로 유명한 7번째 메이저.",
      statusFixed: "closed",
      regHint: "추첨 마감",
      notes: [
        "2027년 8월 29일(일) 개최.",
        "7번째 메이저로 합류한 대회입니다.",
        "2027 추첨 접수는 10월 19일에 마감되었습니다."
      ]
    },
    {
      id: "berlin-2027",
      name: "베를린마라톤",
      shortName: "베를린마라톤",
      en: "Generali Berlin Marathon",
      flag: "🇩🇪",
      region: "world",
      city: "베를린",
      country: "독일",
      tier: "메이저",
      label: "Abbott WMM",
      date: "2027-09-26",
      startTime: null,
      venue: "베를린",
      courses: ["풀"],
      bikePath: "road",
      bikePathNote: "베를린 시내 도로",
      bikePathSource: "베를린마라톤 공식 코스 안내(Straße des 17. Juni·Karl-Marx-Allee 등 도로)",
      fees: [],
      officialUrl: "https://www.generali-berlin-marathon.com",
      officialLabel: "generali-berlin-marathon.com",
      summary: "세계 기록이 가장 많이 나온 초고속 평지 코스.",
      statusFixed: "closed",
      regHint: "추첨 마감 · 결과 12.03 발송",
      notes: [
        "2027년 9월 26일(일) 개최.",
        "타이틀 스폰서가 BMW에서 Generali로 바뀌어 공식 사이트가 generali-berlin-marathon.com으로 이전했습니다.",
        "추첨 결과는 12.03(목)부터 이메일로 순차 발송되었습니다.",
        "당첨되면 참가비 215유로가 Adyen N.V.로 자동 결제됩니다.",
        "평지 코스로 세계 기록 단축에 가장 유리한 대회입니다."
      ]
    },
    {
      id: "chicago-2027",
      name: "시카고마라톤",
      shortName: "시카고마라톤",
      en: "Bank of America Chicago Marathon",
      flag: "🇺🇸",
      region: "world",
      city: "시카고",
      country: "미국",
      tier: "메이저",
      label: "Abbott WMM",
      date: "2027-10-10",
      startTime: null,
      venue: "시카고",
      courses: ["풀"],
      bikePath: "road",
      bikePathNote: "29개 동네 시내 도로",
      bikePathSource: "시카고마라톤 공식 코스·거리통제 안내(29개 네이버후드 통과 도로)",
      fees: [],
      officialUrl: "https://www.chicagomarathon.com",
      officialLabel: "chicagomarathon.com",
      summary: "평탄한 도심 순환 코스. 2027년 10월 10일(일) 개최.",
      statusFixed: "closed",
      regHint: "추첨 마감 · 결과 12.08~09 발송",
      deadlines: [
        { label: "추첨 당첨자 결제 마감", at: "2026-12-16T14:59" }
      ],
      notes: [
        "2027년 10월 10일(일) 개최.",
        "추첨 결과는 12.08(화) 15:00 ~ 12.09(수) 14:59(한국시간) 사이 이메일로 순차 발송됩니다.",
        "당첨자는 12.16(수) 14:59(한국시간)까지 결제해야 참가가 확정됩니다.",
        "참가비는 비거주자 기준 260달러입니다.",
        "메일을 받지 못했다면 공식 사이트의 신청 조회에서 상태를 확인하세요."
      ]
    },
    {
      id: "nyc-2027",
      name: "뉴욕마라톤",
      shortName: "뉴욕마라톤",
      en: "TCS New York City Marathon",
      flag: "🇺🇸",
      region: "world",
      city: "뉴욕",
      country: "미국",
      tier: "메이저",
      label: "Abbott WMM",
      date: "2027-11-07",
      startTime: null,
      venue: "뉴욕",
      courses: ["풀"],
      bikePath: "road",
      bikePathNote: "5개 자치구 도로·다리",
      bikePathSource: "NYRR 공식 코스 안내(5개 자치구 도로·5개 다리·센트럴파크 드라이브)",
      fees: [],
      officialUrl: "https://www.nyrr.org/tcsnycmarathon",
      officialLabel: "nyrr.org/tcsnycmarathon",
      summary: "다리 5개를 건너 5개 자치구를 달리는 세계 최대 규모 마라톤.",
      regs: [
        {
          course: "풀",
          label: "일반 추첨 접수",
          start: "2027-02-03T00:00",
          end: "2027-02-24T23:59",
          note: "미국 동부시간(ET) 날짜 기준 · 시작·마감 시각은 공지 전 · NYRR 공식 사이트에서 신청"
        }
      ],
      regHint: "일반 추첨 2027.02.03~02.24 · 결과 03.03 발표",
      notes: [
        "2027년 11월 7일(일) 개최.",
        "일반 추첨 접수는 2027.02.03~02.24(미국 동부시간), 추첨 결과는 2027.03.03(수)에 발표됩니다.",
        "비NYRR 공인 풀마라톤 기록 보유자는 Time Qualifiers 접수(2027.02.03~02.10)로 보장 엔트리를 신청할 수 있습니다.",
        "NYRR 회원은 2027.02.02까지 회원 자격을 유지하면 03.03 회원 전용 2차 추첨에 자동 응모됩니다(당첨 시 참가비 자동 결제).",
        "보장 엔트리(9+1·15회 완주·2026 취소자 등) 신청 기간도 2027.02.03~02.24입니다."
      ]
    }
  ]
};
