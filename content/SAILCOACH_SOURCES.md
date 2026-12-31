# SailCoach 공개 정보 근거

2026-12-24 운영자가 WoozyLab에 앱 소개, 고객지원, 개인정보처리방침을 공개하기로 확인했다. 앱은 출시 준비 중이다.

- iPhone과 iPad 지원, 최소 버전 17은 Xcode 프로젝트 설정에서 확인했다. 학습, 출항 전, 항해 중, 항해 후의 안내는 SailingCoachView.swift, BriefingView.swift, RecordingControlPanel.swift, ReplayView.swift 및 AppInfoView.swift를 기준으로 정리했다.
- 위치 사용 목적은 Info.plist와 DepartureLocationViewModel.swift, IPhoneSailingRecordingService.swift에 근거한다. 현재 위치 예보와 기준 수역 연습 예보를 구분하고 항해 기록 중 백그라운드 위치 사용을 안내했다.
- 앱에 포함된 SailCoach/Resources/PrivacyPolicy.json 원문을 content/sources/sailcoach/2026-12-24/PrivacyPolicy.json에 보관했다. 앱에서 쓰는 시행일과 본문을 그대로 옮기고 웹 방문 안내를 덧붙였다. 방침이 바뀌면 앱과 웹을 함께 대조한다.
- 운영자가 고객지원과 개인정보 문의 주소로 ycw012@naver.com을 확인했다. 문의 메일과 첨부 자료는 답변 완료 후 30일 이내에 메일함과 휴지통에서 삭제한다.
- 웹 방문 기록은 [GitHub Pages 데이터 수집 안내](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection)와 [GitHub 개인정보처리방침](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement)을 참고했다. 문의 메일의 보관 기간은 GitHub에 적용되지 않는다.
- 앱 아이콘은 SailCoachAppIcon.png 원본이다. 소개 이미지에는 한국어 학습 탭의 연습 예시만 사용했다. 실제 항해 기록과 위치는 포함하지 않았다.
- 웹용 고객지원과 개인정보처리방침 본문은 content/sources/sailcoach/2026-12-24/에 보관하고 content/document-provenance.json에서 원문과 본문의 해시를 관리한다.

## 2026-12-26 위치 보정과 손상 원본 안내

- 앱의 개정 방침과 웹 본문은 `content/sources/sailcoach/2026-12-26/`에 보관했다. 웹에서만 필요한 사이트 방문 안내는 유지했다.
- 풍각 나침반의 진북 보정과 중지 조건은 DepartureLocationViewModel.swift, 보정 기준은 BriefingView.swift에 따른다. 사용자가 요청한 예보 조회와 나침반 보정용 위치를 구분했다.
- SailingSessionStore.swift의 원본 보관, 개별 항해 식별 후 삭제, 전체 삭제 동작을 ReplayView.swift의 버튼 이름과 함께 안내했다. 손상으로 식별할 수 없는 부분은 개별 삭제 뒤에 남을 수 있다.

## 2026-12-31 입문 과정과 Apple Watch

- 앱의 2026-12-27 시행 방침 원문과 웹용 본문은 `content/sources/sailcoach/2026-12-27/`에 보관했다. 앱의 안내 문단을 유지하고 GitHub Pages 방문 안내는 웹에서만 제공한다.
- SailCoach 1.0 (3)의 DinghyCourseView, WatchRecordingView, WatchVoyageTransfer, WatchVoyageImporter와 워치의 Info.plist를 기준으로 학습, 위치 권한, 저장과 재전송을 안내한다. 학습에 워치는 필요하지 않다.
- 워치의 전송 대기 사본과 중복 수신을 막는 식별자는 구분한다. WatchConnectivity로 연결된 iPhone에 보낸다. 워치 화면의 계측값은 시뮬레이터 예시다.
