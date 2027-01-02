# 2027-01-02 종이쏙 1.1 소개와 문서

- [종이쏙](jongissok/)에 홈, 연속 촬영, 영수증 합치기, 합계 용량 줄이기 화면을 반영했다. [고객지원](jongissok/support/)에서 촬영·편집과 파일 제출 방법을 찾을 수 있다.
- [개인정보처리방침](jongissok/privacy/)은 사진 추가 권한, 문서함과 도구의 임시 파일, 외부 사본과 메타데이터를 구분한다. 최초 시행일과 답변 완료 후 30일 이내 메일함·휴지통 삭제 기준은 유지했다. [근거와 보존 원문](content/JONGISSOK_SOURCES.md)을 참고한다.
- 사이트 검사 107개 통과. 390px와 1320px에서 세 페이지와 한영 허브 여섯 곳을 확인했다. 허브에는 종이쏙 요약만 바뀌었다. 앱은 출시 준비 상태다.

---

# 2026-12-31 Peeki 외부 테스트 준비

- [Peeki 소개](peeki/), [고객지원](https://woozy-a.github.io/WoozyLab/peeki/support/), [개인정보 처리방침](https://woozy-a.github.io/WoozyLab/peeki/privacy/)을 한국어로 추가했다. 한영 허브에서 모두 연결한다. 상태는 출시 준비이며 App Store 링크는 비워 두었다.
- [공개 자료 근거](content/PEEKI_SOURCES.md)에 홈 화면, 선택 첨부 및 문의 종료 후 30일 이내 삭제 기준을 기록했다. 사진 앱과 Peeki 앨범의 별도 삭제, 기기 안에서의 스티커 처리, TestFlight와 웹사이트의 처리 주체를 구분했다.
- 106개 검사 통과. 390px와 1498px에서 새 페이지 세 개와 한영 허브 여섯 곳을 확인했다. 기존 세부 페이지 44개는 CSS 캐시 버전만 변경됐다.

---

# 2026-12-27 밥픽 웹앱 바로가기

- 한국어·영어 홈의 Apps 첫 줄에 밥픽을 배치했다. 기존 `#web-labs`는 카드로 이동하고, 카드 전체가 [밥픽](https://woozy-a.github.io/lunch-picker/)을 연다. 별도 지원·개인정보 페이지는 만들지 않았다.
- `npm run validate` 86개 테스트 통과. 1320px·390px에서 한영 홈을 확인했고 영문 320px와 키보드 이동 및 실제 추천 화면 로딩도 확인했다. 나머지 43개 HTML은 CSS 버전만 갱신했다.

---

# 2026-12-20 옮겨봄 한국어 사용 안내와 개인정보처리방침

- 앱 소개는 [옮겨봄](omgyeobom/), 스토어용 링크는 [고객지원](https://woozy-a.github.io/WoozyLab/omgyeobom/support/)과 [개인정보처리방침](https://woozy-a.github.io/WoozyLab/omgyeobom/privacy/)이다. 출시 준비 상태로 표시한다. 영어 허브는 한국어 상세로 연결한다.
- 카메라·LiDAR 사용, 기기 저장·백업·삭제, 사용자가 선택하는 공유, 문의 메일 보관과 웹 방문 기록을 구분했다. 공개 자료 근거는 [옮겨봄 자료 출처](content/OMGYEOBOM_SOURCES.md)에 있다. 정책 버전 1.0의 시행일은 2026-12-20이다.
- 첫 공개 후 전체 HTML 41개와 아이콘·샘플 화면·테마 CSS의 HTTP 200 응답 및 원문 일치를 확인했다. 같은 날 소개 페이지의 입체 보기 이미지를 최신 디자인의 샘플 방 화면으로 교체했다. 고객지원과 방침은 그대로 유지했다.
- 공통 템플릿 검사 76개를 통과했다. 390px와 1320px에서 소개·지원·개인정보 세 페이지와 한국어·영어 허브 여섯 페이지를 확인했다. 스토어 등록·심사·출시는 이 사이트의 공개와 별도다.

---

# 2026-12-20 뭐 입고 나가지? 표시 이름 및 날씨 지역 안내

- 기존 `/weatherfit/` 주소와 지원·개인정보 링크를 유지했다. 한국어 목록과 상세는 ‘뭐 입고 나가지?’, 영어 목록은 ‘Mwoipna’다. 아이콘과 문의 메일 제목을 같은 앱으로 맞췄다.
- 빌드 7부터의 지역 선택 및 설정 해제를 지원·개인정보 안내에 반영했다. 근거는 `content/WEATHERFIT_SOURCES.md`에 있다. 출시 준비 상태를 유지하며 공개 App Store 주소는 출시 후 확인한다.

---

# 2026-11-06 BeyondTheBricks 지원 사이트 추가

- 한국어·영어 소개, 고객지원, 개인정보처리방침 6개 페이지와 허브 연결 추가.
- 원본 정책 시행일 2026-11-04 유지. 사용자 지정 앱 이름, iPadOS별 기능 범위, 카메라 권한, 비제휴 고지 안내.
- npm run validate: 30개 HTML, 5개 앱 데이터, 851개 참조, 9개 언어 대응쌍, 테스트 56/56 통과.
- 브라우저 390/1440px: 신규 6페이지 및 한국어·영어 허브 6페이지 총 24개 조합에서 가로 넘침 없음. 신규 이미지 정상, 키보드 포커스 3px 표시 확인. 홈 하단 기존 Babpick 이미지는 모바일에서 lazy loading 대기 상태로 확인.
- 앱 내부 AppLinks와 App Store Connect URL 교체는 앱 담당자 후속 작업. 앱 코드·서명은 이 사이트 변경에 포함하지 않음.
- 앱 실기기 검증과 App Store 심사 준비는 웹 검증과 별개. 공개 App Store URL과 최종 스크린샷은 추후 추가.
- 출처: content/BEYONDTHEBRICKS_SOURCES.md.

---

# WoozyLab 현재 상태 · 2026-11-06

## WeatherFit 추가 · 공개 확인 완료

사용자 요청으로 WeatherFit 한국어 소개·지원·개인정보처리방침과 앱 아이콘을 추가했다. 출시 준비 상태이며 확인되지 않은 App Store 링크와 검토되지 않은 영어 상세는 만들지 않았다. 앱 화면은 별도 선정 전이므로 소개 페이지에서 실제 앱 아이콘을 사용한다. 승인된 원본 문서와 가져오기 근거는 `content/WEATHERFIT_SOURCES.md`, 원문·본문 해시는 `content/document-provenance.json`에 있다.

- 생성 페이지 24개, 앱 JSON 4개 검증. `npm run validate` 회귀 검사 **48/48 통과**.
- 기존 앱 JSON·지원/정책 본문·공통 CSS·템플릿은 변경하지 않았다. 기존 앱 상세 HTML도 그대로이며 한국어/영어 허브 6개에 WeatherFit 항목만 추가했다.
- 별도 Chrome에서 새 3개 페이지와 한국어·영어 허브 6개를 390px·1280px로 확인했다. 18조건 모두 가로 넘침·깨진 이미지가 없었고 소개·지원·정책 화면을 직접 검토했다. 지연 로딩 이미지는 decode 완료 후 판정했다.
- 공개 경로: `/weatherfit/`, `/weatherfit/support/`, `/weatherfit/privacy/`. 구현 커밋 `1e32af9`를 main에 push했고 GitHub Pages API에서 해당 커밋 `built`를 확인했다.
- 공개 HTML 24개와 WeatherFit 아이콘, 총 25주소가 모두 HTTP 200이고 로컬 원본 SHA256과 일치했다. 기존 페이지도 함께 확인했다. 검증 기록과 화면은 `/private/tmp/weatherfit-site-20261106-checks/`의 임시 자료다.
- 이번 사이트 공개는 앱의 App Store 업로드·출시를 뜻하지 않는다. App Store URL, 실제 앱 화면 선정, 영어 상세 검토는 `apps/weatherfit.json`의 TODO로 남았다.

## 이전 기록 · 2026-10-16

## GlassLingo 출시 준비 웹 갱신

GlassLingo의 승인된 V4.08 자료를 한국어 소개·지원·개인정보 페이지에 반영하고, 대응 영어 세 페이지를 추가했다. **사이트 커밋 `a8ceddab8773c14e6a25e10cc4d9ccafb6ba6941`을 `origin/main`에 푸시했고 GitHub Pages 빌드 완료를 확인했다.** 공개 HTTPS 12페이지 모두 HTTP 200이며 로컬 원본과 SHA256이 일치한다. 앱은 출시 준비 상태이고 App Store 다운로드 주소는 확인되지 않아 `null`로 유지한다.

- 첫 무료 공개판의 영어↔한국어, macOS 26.4 이상, 화면 기록 권한과 언어 모델 준비 조건을 안내한다.
- 선택형 AI 재번역의 macOS 27 이상·Apple Intelligence 지원 Mac·활성화·모델 및 언어·이미지 처리 조건을 지원 페이지에 명시한다.
- 2026년 10월 13일 승인된 한국어·영어 정책을 문장 그대로 가져왔다. 수동 신고, 해결 후 30일 이내 수신 메일·별도 사본 삭제와 QA 예문 재사용 시 별도 동의를 포함한다.
- 승인 정책 원문 사본과 원본 커밋·SHA256, 생성 본문 해시를 보관한다. [GlassLingo 자료 출처](content/GLASSLINGO_SOURCES.md)와 `content/document-provenance.json`에서 확인할 수 있다.
- `apps/glasslingo.json`의 검토된 영문 소개로 `/en/glasslingo/`, `/en/glasslingo/support/`, `/en/glasslingo/privacy/`를 생성한다. 기존 한국어 경로와 언어 간 이동을 유지한다.
- KeyPic·오랜나무의 생성 HTML과 공통 CSS에는 변경이 없다. 기존 GitHub Pages `main` / `(root)` 배포 방식을 유지한다.

### 검증 결과

| 구분 | 결과 |
| --- | --- |
| 생성·스키마 | 21개 HTML 원본 일치, 앱 JSON 3개 및 기존 누락·날짜·asset guard 통과 |
| 링크·언어 대응 | 참조 577개, 언어 대응 9쌍, negative guard 10개 통과 |
| 회귀 검사 | 42/42 통과. 승인 정책 원문과 HTML의 전체 문장 일치, 원본 사본 해시 포함 |
| 출처 확인 | 네 지원·정책 문서의 출처 해시가 GlassLingo `e1a1086` 원본과 일치 |
| Chrome 반응형 | GlassLingo 한국어·영어 6페이지와 한국어·영어 허브 6페이지를 1440/390/320px에서 검사, 총 36건. 가로 넘침·깨진 이미지 0개 |
| 실제 화면 확인 | 데스크톱 소개와 모바일 폭 영어 정책의 내용·배치 확인 |
| 키보드 | Tab 이동 시 파란색 3px 포커스 outline 표시 확인 |
| Git 형식 | `git diff --check` 통과 |
| 공개 배포 | `a8ceddab8773c14e6a25e10cc4d9ccafb6ba6941` 푸시 완료. Pages API `built`, 오류 `null`, 갱신 시각 `2026-10-16T00:31:17Z` 확인 |
| 공개 본문 대조 | GlassLingo 한국어·영어 소개·지원·정책 6페이지와 한국어·영어 허브 6페이지, 총 12개 HTTPS 주소가 HTTP 200이며 로컬 원본과 SHA256 일치 |

공개 확인 기록은 GlassLingo 앱 저장소의 `docs/research/V4.08-release-preparation-2026-10-16/website-public-verification.json`에 보관한다.

### 다음 작업

App Store Connect의 영어 소개·지원·개인정보 링크를 공개 확인한 새 영어 경로와 대조한다. 앱 제출·심사·출시는 웹 배포와 별도로 진행한다.

## 이전 기록 2026-09-06

아래는 공통 틀 정리 당시의 기록이다. 당시 공개 배포 결과를 위 GlassLingo 변경의 배포 결과로 간주하지 않는다.

### 이번 범위

공통 틀 정리 + KeyPic·GlassLingo 정돈 + 오랜나무 소개·지원·개인정보 추가.
앱 코드는 수정하지 않았으며 Supabase와 별도 WitnessTree-Legal 사이트에도 쓰기 작업을 하지 않았다.

### 완료

- 3개 앱 / 18개 공개 경로를 공통 틀로 생성. 기존 15개 경로와 영어 전환, 밥픽 링크 유지.
- `layout.mjs`: 메뉴·푸터. `pages.mjs`: 소개·허브·문서 틀. 앱별 개성은 아이콘/실제 화면/테마로 분리.
- 앱 데이터와 정책 본문을 원본으로 관리. 생성 HTML 직접 수정은 검사에서 거부.
- 지원·정책 본문 8개를 해시로 대조하여 원문 보존 확인. 앱별 기존 연락처 유지.
- 오랜나무는 출시 준비이며 AR/방문 인증을 공개 기능으로 홍보하지 않음.
- 의존성 추가/버전 변경 없음. 기존 npm 잠금 파일 유지.
- 기존 미추적 `.DS_Store`는 삭제하지 않고 ignore에만 추가.

### 검증

| 구분 | 결과 |
|---|---|
| 공통 생성 | 18개 HTML 생성 및 최신 원본 일치 PASS |
| 스키마 | 앱 JSON 3개 및 기존 누락/날짜/asset guard PASS |
| 링크/문구 | 477개 참조, 언어 대응 6쌍, 기존 negative guard 10개 PASS |
| 회귀 검사 | 36/36 PASS (문서 본문 보존 8개, 페이지 계약 18개 포함) |
| HTTP 로컬 응답 | 페이지 18개 + 새 asset/CSS 5개 전부 200 |
| Git 형식 | diff whitespace 검사 PASS |
| 반응형 브라우저 구조 | 18개 경로 × 1440/390/320px = 54건 PASS. 가로 넘침 없음, H1 한 개, 로드 완료된 이미지의 오류 없음 |
| 실제 화면 확인 | 라이트 모드 데스크톱 홈 및 320px 오랜나무 화면 확인. 제목·메뉴·카드 잘림 없음 |
| 이동/키보드 | 오랜나무 고객지원·개인정보 링크, 앱별 문의 주소, Tab 포커스 표시 및 본문 바로가기 이동 PASS |
| 별도 검수 필요 | 실제 iPhone Safari, 다크 모드 화면, 200% 텍스트 확대는 NOT RUN. 반응형 폭 검사를 실기기 검수로 간주하지 않음 |
| 공개 배포 | 기존 main / (root) GitHub Pages에서 사이트 커밋 906f16c 배포 built 확인 |
| 공개 원본 대조 | 페이지 18개 + 새 asset/CSS 5개 = 23개 HTTP 200 및 SHA-256 원본 일치 PASS |

공개 사이트: https://woozy-a.github.io/WoozyLab/
오랜나무: https://woozy-a.github.io/WoozyLab/orannamu/
기존 사이트 주소를 유지해 공개했다. 공개 홈의 실제 브라우저에서도 세 앱과 메뉴를 확인했다.
로컬 미리보기 서버는 배포 완료 후 종료한다. 앱 자체를 출시한 것은 아니다.

### 다음 단계

1. 오랜나무 앱의 지원·정책 URL 변경은 앱 저장소에서 별도 작업한다. 기존 WitnessTree-Legal URL은 삭제하지 않는다.
2. 앱 출시 준비에서 App Store Connect 등록 정보와 연결할 공개 URL을 확인한다. 이번 사이트 작업은 앱 코드·서명·배포·Supabase를 변경하지 않았다.
3. 실제 iPhone Safari, 다크 모드, 200% 텍스트 확대는 후속 검수한다.

### 확인되지 않은 정보

- 세 앱의 App Store URL: 확인 전까지 가짜 다운로드 버튼 없음.
- KeyPic의 정확한 권한 명칭, GlassLingo의 실제 출시 동작과 조건부 정책 일치: 기존 TODO 유지.
- 오랜나무 영어 상세 페이지와 구조화된 권한 목록: 후속 확인. 기존 승인 정책은 게시용으로 보존.
- 오랜나무 문의는 ckddn8383@gmail.com, 나머지 대표 문의는 ycw012@naver.com. 사용자 승인 없이 통합하지 않음.
