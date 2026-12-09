/*!
 * 마라톤 레이더 — 대회 데이터
 * 기준일: 2026-12-09 (국내 일정은 각 대회 공식 홈페이지·공지 확인분)
 * 접수 상태는 app.js 가 오늘 날짜로 자동 계산합니다.
 * statusFixed 가 있으면 그 값을 그대로 사용합니다(해외 메이저 등 접수 기간이 공개되지 않은 경우).
 */
window.MARATHON_DATA = {
  updatedAt: "2026-12-09",
  sourceNote: "2026-12-09 확인 기준. 접수 일정·참가비는 주최 측 사정으로 변경될 수 있습니다.",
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
      fees: [["풀", "90,000원"], ["10km", "60,000원"], ["5km", "30,000원"]],
      officialUrl: "https://daegumarathon.daegu.go.kr",
      officialLabel: "daegumarathon.daegu.go.kr",
      summary: "골드라벨 국내 대표 풀코스 대회. 대구 도심을 가로지르는 평탄한 코스로 기록 단축에 유리합니다.",
      statusFixed: "closed",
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
        }
      ],
      deadlines: [
        { label: "1·2차 신청분 취소(환불) 마감", at: "2026-12-10T23:59" }
      ],
      notes: [
        "풀코스 2차와 10km·건강달리기 2차 모두 조기 마감되었습니다.",
        "1·2차 결제 기간도 모두 끝나 새로 접수할 수 없습니다.",
        "이미 결제한 신청의 취소(환불)만 12.10(목) 23:59까지 가능합니다.",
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
      fees: [],
      officialUrl: "https://www.seoul-marathon.com",
      officialLabel: "seoul-marathon.com",
      summary: "플래티넘라벨 국내 최고 권위 대회. 2027년에는 제97회 동아마라톤을 겸해 열립니다.",
      statusFixed: "closed",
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
      fees: [["풀", "50,000원"], ["하프", "45,000원"], ["10km", "40,000원"], ["5km", "20,000원"]],
      officialUrl: "http://www.hcmrt.or.kr",
      officialLabel: "hcmrt.or.kr",
      summary: "벚꽃 시즌에 열리는 경남 대표 대회. 풀·하프·10km·5km 전 종목, 모집 1만명 선착순.",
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
      fees: [],
      officialUrl: "https://www.nyrr.org/tcsnycmarathon",
      officialLabel: "nyrr.org/tcsnycmarathon",
      summary: "다리 5개를 건너 5개 자치구를 달리는 세계 최대 규모 마라톤.",
      statusFixed: "upcoming",
      regHint: "추첨 접수 예정 · 2027년 2월경 오픈 예상",
      notes: [
        "2027년 11월 7일(일) 개최.",
        "추첨 접수는 2027년 2월경 오픈할 예정입니다(공식 발표 전 예상).",
        "오픈 시점이 발표되면 이 카드에 반영됩니다."
      ]
    }
  ]
};
