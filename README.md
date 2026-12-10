# 🏃 마라톤 레이더 (Marathon Radar)

2027 시즌 **국내 메이저 + 해외 8대 메이저 마라톤 일정·접수 D-day** 모바일 웹앱(PWA) 프로토타입입니다.
빌드 도구 없이 순수 정적 파일로만 동작해서, 폴더를 그대로 GitHub Pages·Cloudflare Pages·Netlify에 올리면 바로 서비스됩니다.

**▶ 운영 중인 사이트: <https://gazuang10.github.io/marathon-radar/>** (GitHub Pages, `main` 브랜치 루트)

---

## 폴더 구조

```
projects/marathon-radar/
├── index.html                 # 화면 구조 + SEO 메타(OG, JSON-LD)
├── styles.css                 # 디자인 시스템(다크/라이트 테마, 카드, 타임라인, 바텀시트)
├── app.js                     # 상태 계산·필터·검색·타임라인·상세모달·캘린더(.ics)
├── data/
│   └── races.js               # ★ 대회 데이터 (여기만 고치면 목록이 바뀝니다)
├── manifest.json              # PWA 매니페스트(홈 화면 추가)
├── sw.js                      # 오프라인 캐시 서비스 워커
├── icon.svg                   # 벡터 아이콘
├── icon-192.png               # PWA 아이콘 192px
├── icon-512.png               # PWA 아이콘 512px
├── icon-512-maskable.png      # 마스커블 아이콘
├── robots.txt                 # 검색 로봇 허용 + sitemap 등록
├── sitemap.xml                # 검색엔진 사이트맵
└── README.md
```

## 로컬에서 열기

- **가장 간단히:** `index.html` 파일을 브라우저로 열면 됩니다(`file://`에서도 동작).
- **PWA·서비스워커까지 확인:** 로컬 서버로 열어야 합니다.

```bash
cd projects/marathon-radar
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000
```

## 무료 배포

### GitHub Pages (현재 사용 중)
이 저장소는 이미 <https://gazuang10.github.io/marathon-radar/> 로 배포되어 있습니다.
`main` 브랜치에 푸시하면 30초~1분 안에 자동 반영됩니다(Settings → Pages → Source: `Deploy from a branch` → `main` / `root`).

새 계정에 처음 올릴 때는:
```bash
git init && git add . && git commit -m "마라톤 레이더 2027"
git branch -M main
git remote add origin https://github.com/<계정>/<저장소>.git
git push -u origin main
```

### Cloudflare Pages
대시보드 → Workers & Pages → Create → Pages → **Upload assets**로 이 폴더를 그대로 업로드
(또는 Git 저장소 연결, Build command 없음 / Output directory `/`).

### 배포 후 체크리스트
1. ~~`index.html`의 canonical·`og:url`에 실제 도메인 입력~~ → `https://gazuang10.github.io/marathon-radar/` 반영 완료
2. ~~OG 이미지(`og:image`)를 절대 주소로 변경~~ → `https://gazuang10.github.io/marathon-radar/icon-512.png` 반영 완료
3. ~~`robots.txt`의 Sitemap 주석 해제 + `sitemap.xml` 추가~~ → `sitemap.xml` 추가, `robots.txt`에 Sitemap 등록 완료
4. Google Search Console / 네이버 서치어드바이저에 사이트 등록 (남은 작업 — 소유 확인 메타태그나 HTML 파일을 받아오면 이 저장소에 넣어 인증)

## 데이터 수정 방법 (`data/races.js`)

대회 하나가 객체 하나입니다. 새 대회는 배열에 복사해서 추가하면 목록·타임라인·상세·캘린더에 자동 반영됩니다.

```js
{
  id: "daegu-2027",              // 고유 ID (공유 링크 #race-id 로도 사용)
  name: "대구마라톤",
  shortName: "대구마라톤",        // 배너·타임라인용 짧은 이름
  en: "Daegu Marathon",
  flag: "🇰🇷",
  region: "kr",                  // "kr" | "world"
  city: "대구", country: "대한민국",
  tier: "골드라벨", label: "Gold Label",
  date: "2027-02-28",            // null 이면 '일정 미발표'
  startTime: "08:00",            // 모르면 null
  venue: "대구 국채보상공원",
  courses: ["풀", "10K", "5K"],  // 풀 | 하프 | 10K | 5K
  bikePath: "road",              // 코스 자전거도로 여부: "included"(포함) | "road"(일반 도로) | "unknown"(미확인)
  bikePathNote: "달구벌대로 등 도심 도로",   // 어느 구간인지 짧은 설명(카드·상세에 표시)
  bikePathSource: "대구마라톤 공식 코스맵",   // 확인 근거(메모용, 화면 미표시)
  fees: [["풀", "90,000원"]],
  officialUrl: "https://daegumarathon.daegu.go.kr",
  officialLabel: "daegumarathon.daegu.go.kr",
  summary: "한 줄 소개",
  regs: [                        // 접수 일정(자동으로 접수중/임박/예정/마감 계산)
    { course: "풀", label: "2차 접수", start: "2026-11-23T10:00", end: "2026-11-24T23:59", note: "결제 11.25~27" }
  ],
  deadlines: [ { label: "참가 취소(환불) 접수 마감", at: "2026-11-30T14:00" } ],
  notes: ["체크 포인트1", "체크 포인트2"],
  statusFixed: "closed",         // 접수 기간을 공개하지 않는 대회만: open|soon|upcoming|closed|tba
  regHint: "일반 추첨 마감 · 자선 엔트리만 가능"
}
```

- 접수 상태는 **오늘 날짜로 매번 다시 계산**됩니다. `start`가 지나고 `end` 전이면 `접수중`, 14일 안에 시작하면 `접수임박`, 그 뒤는 `접수예정`, 다 지나면 `마감`.
- 시각은 한국 시간(KST) 기준으로 입력합니다. 캘린더 링크·.ics는 UTC로 자동 변환됩니다.
- `data.updatedAt`과 `sourceNote`의 기준일도 함께 갱신하세요.

## 광고(수익화) 넣는 위치

2026-12-10 애드센스 정책("게시자 콘텐츠가 없는 화면에 표시되는 광고") 대응으로 **목업 광고 박스와 광고 미리보기 토글은 코드에서 완전히 삭제**했습니다. 지금 화면에는 광고가 전혀 없고, 승인 후 아래 두 주석 자리에 실제 광고 단위를 넣습니다.

| 슬롯 | 위치 | HTML |
|---|---|---|
| 상단 배너 | 하이라이트 배너 바로 아래 `<!-- 애드센스 광고 위치(상단) -->` 주석 | `<ins class="adsbygoogle" data-ad-format="auto">` |
| 인피드 | 리스트 섹션 아래 `<!-- 애드센스 인피드 광고 위치 -->` 주석 | `<ins class="adsbygoogle" data-ad-format="fluid">` |

- 승인 후 광고 단위를 만들고 `data-ad-slot` 값을 채워 주석을 해제하면 됩니다. `app.js`의 광고 관련 코드·스타일도 함께 삭제되어 별도 토글이 없습니다.
- 애드센스 승인 전에는 러닝용품 제휴 링크를 넣지 마세요. 광고·제휴 배너가 섞이면 심사에서 다시 문제가 될 수 있습니다.

## 애드센스 승인 대비 파일

- `privacy.html` — 개인정보처리방침(쿠키·맞춤형 광고·localStorage 고지). 사이트 푸터에서 링크.
- `ads.txt` — `google.com, pub-6558413922757166, DIRECT, f08c47fec0942fa0`. 같은 줄이 루트 도메인(`gazuang10.github.io`, 별도 저장소 `gazuang10.github.io`)에도 있어야 `/ads.txt`가 열립니다.

## 기능 요약

- 상단 하이라이트 배너: 가장 임박한 접수 일정 + D-day, 마감 임박 공지(예: 서울마라톤 취소 마감)
- 필터: 지역(전체/국내/해외 8대) · 접수 상태 · 종목 칩(다중 선택) · **자전거도로 포함 코스 제외**(포함이 확인된 코스만 숨기고 `❔ 코스 미확인`은 표시) · 실시간 검색 · 정렬(접수 임박순/대회일순)
- 코스 자전거도로 뱃지: 대회 카드·상세에 `🚲 자전거도로 포함` / `🏙️ 일반 도로 코스` / `❔ 코스 미확인` 표시(공식 코스 안내·코스맵·러너 후기로 확인된 경우만 분류, 추측 없음)
- 보기 전환: 리스트 / 월별 타임라인
- 상세 바텀시트: 대회일·장소·종목·참가비·접수 일정·체크 포인트, 공식 사이트 링크,
  구글 캘린더 추가(대회일/접수일), `.ics` 저장(접수일은 30분 전 알람 포함), 공유/링크 복사
- 다크/라이트 테마, PWA(홈 화면 추가 + 오프라인 캐시), 공유 딥링크(`#race-daegu-2027`)
- `index.html`에 18개 대회 정적 카드가 미리 렌더되어 있어 JS가 실행되지 않는 크롤러도 전체 일정을 읽을 수 있습니다(JS가 로드되면 리스트가 다시 그려지고 필터·검색·타임라인·상세 시트가 동작).
- 정적 카드·요약표 생성기: `python3 tools/build_static.py` (카드), `python3 tools/build_static.py --table` (랜딩 요약표 행). `data/races.js`를 고친 뒤 정적 카드도 함께 regenerate하세요.

## 러너 리뷰·별점 (Supabase)

- 대회 카드에 `★ 평균 (리뷰 수)` 또는 `☆ 리뷰 남기기` 칩이 표시되고, 상세 시트 `러너 리뷰` 영역에서 별점(1~5)·닉네임(1~20자)·한줄평(2~300자)을 등록합니다.
- 저장소는 Supabase REST(`/rest/v1/race_reviews`)이며 SDK 없이 `fetch`로만 호출합니다. 설정은 `app.js` 상단 `SUPABASE` 객체(URL·publishable key·테이블명)에서 바꿉니다.
- 닉네임·한줄평은 모두 HTML 이스케이프해서 렌더링합니다(XSS 방지). 등록 중에는 버튼이 잠기고, 값 검증은 브라우저와 DB 제약에서 함께 합니다.

### 테이블 (SQL Editor에서 한 번)

```sql
create table if not exists public.race_reviews (
  id bigint generated always as identity primary key,
  race_id text not null,
  nickname text not null check (char_length(nickname) between 1 and 20),
  rating smallint not null check (rating between 1 and 5),
  comment text not null check (char_length(comment) between 2 and 300),
  created_at timestamptz not null default now()
);

create index if not exists idx_race_reviews_race_id on public.race_reviews (race_id, created_at desc);

alter table public.race_reviews enable row level security;

create policy "read_reviews" on public.race_reviews for select using (true);
create policy "insert_reviews" on public.race_reviews for insert with check (true);

-- ★ 필수: anon 역할 권한 (없으면 REST가 401 permission denied)
grant select, insert on public.race_reviews to anon, authenticated;
grant usage, select on all sequences in schema public to anon, authenticated;
```

- 수정·삭제 정책은 만들지 않아 누구도 기존 리뷰를 바꾸거나 지울 수 없습니다.
- 운영 데이터에 테스트 리뷰를 남기지 마세요. 화면 확인은 실패 상태(빈 목록·오류 안내)로도 가능합니다.

## 주의

- 일정·참가비는 2026-12-10 확인 기준이며 주최 측 사정으로 바뀔 수 있습니다. 화면 하단에도 공식 확인 안내를 넣어 두었습니다.
- 실제 서비스 전에는 각 대회 공식 페이지에서 접수 기간을 한 번 더 확인하고 `data/races.js`를 갱신하세요.
