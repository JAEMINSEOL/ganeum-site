// 사이트 설정 — 공개 저장소이므로 비밀값을 두지 않는다.

// 칼럼 조회수: 가늠 API 의 공개 경로가 사이트 GA4 속성의 칼럼별 조회수 합계를 돌려준다(외부 카운터 서비스 없음).
// 형식: GET {COLUMN_VIEWS_URL} → { "views": { "/columns/<slug>/": 정수 }, "updated_at": "..." }
// 비어 있으면 조회수 표시가 꺼진다. 켜는 값: API 주소 + '/v1/public/column-views'
//   (예: 'https://ganeum-api-....run.app/v1/public/column-views'). API 쪽 config/column_views.yaml 도 켜야 한다.
// 개발 중 화면 확인용: 환경변수 PUBLIC_VIEWS_DEMO=1 이면 가짜 숫자를 보여 준다(개발 서버 전용).
export const COLUMN_VIEWS_URL = 'https://ganeum-api-586607323563.asia-northeast3.run.app/v1/public/column-views';

// 가늠 서비스 앱 주소 — 홈의 "로그인하여 분석하기 / Google로 회원가입" 버튼이 이 앱의 로그인(POST /auth/login)으로 이어진다.
// 앱이 배포되기 전에는 비워 둔다(버튼 숨김). 배포 후: 'https://app.data-ganeum.com'
// 앱 쪽 apps/web 의 LOGIN_START_ORIGINS 에 이 사이트 주소(https://data-ganeum.com)가 들어 있어야 한다.
// 개발 확인용: 환경변수 PUBLIC_APP_URL=http://localhost:3000 으로 개발 서버를 띄우면 그 주소를 쓴다(개발 서버 전용).
export const APP_URL = 'https://ganeum-web-586607323563.asia-northeast3.run.app';

// 검색 결과·브라우저 탭·공유 카드에 보이는 제목 (2026-11-01 사용자 결정 — 안 E)
// SITE_TITLE: 홈 제목. PAGE_TITLES: 페이지별 제목(앞부분). 각 칼럼 글은 "칼럼 제목 | 가늠" 으로 자동.
// 2026-11-11 운영자 규칙: 보이는 글자에 가운데점, 줄표를 쓰지 않는다(제목 구분은 " | ").
// 검색 결과에는 앞쪽 약 30자만 보이므로 핵심어를 앞에 둔다.
// 2026-11-14 운영자 결정: 브랜드명은 가늠 유지, 부제는 설명 자리에만. 2026-11-29: "데이터 닥터"를 "데이터 기반 진단"으로 바꿈.
// 2026-12-22 대문 개편(사이트 분석 중심, 기획자 지침 landing-signup-directive §3): 설명 자리를 사이트 분석으로 바꿈.
export const SITE_TITLE = '가늠 | 내 사이트 분석, GA4 연결부터 해석까지';
export const HOME_DESCRIPTION = 'AI가 만들어 줬는데, 잘되는지는 누가 알려 주나요? AI 코딩 도구에 파일 하나 넣으면 GA4 연결부터 해석까지 가늠이 해요. 올린 다음 날 다시 온 사람이 있었는지, 어디서 왔는지 매일 결론부터 알려 드려요. 첫 달 무료.';
export const PAGE_TITLES = {
  request: '데이터 분석 의뢰, 상담과 견적 무료',
  columns: '데이터 분석 칼럼',
  refund: '환불정책',
  pricing: '티켓 상품 안내',
  terms: '이용약관',
  privacy: '개인정보처리방침',
  siteAnalysis: '사이트 분석, 다음 날 다시 온 사람을 알려 드려요',
};

// 사이트 분석 가격 문구 (2026-12-22, 법무 검토 중). 대문과 사이트 분석 페이지가 모두 여기서 읽는다.
// 법무 검토 결과로 문구가 바뀌면 이 객체만 고친다. 보이는 글자에 가운데점, 줄표를 쓰지 않는다.
//  - line: 가격 한 줄 (첫 달 무료 = 가입 티켓 5장(30일 만료)으로 기간권 1개월(3티켓)을 여는 것)
//  - ctaNote: GA4 버튼 바로 아래 한 줄
//  - freeShort: 대문 첫 화면 한 줄 끝에 붙는 짧은 말
export const VITALS_PRICE = {
  line: '첫 달 무료, 이후 월 990원, 자동 연장 없음',
  ctaNote: '첫 달 무료, 연결은 무료',
  freeShort: '첫 달 무료.',
};

// 판단 보류 기준 — 가늠 저장소 config/vitals.yaml 의 min_denominator(100), min_period_days(14)와 같아야 한다.
// 앱 기준이 바뀌면 여기도 맞춘다.
export const VITALS_HOLD = { minDenominator: 100, minPeriodDays: 14 };
