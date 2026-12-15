# 종이쏙 공개 정보 근거

2026-12-15에 종이쏙 앱과 운영자 답변을 기준으로 확인했다.

- 앱 표시명, iPhone·iPad 지원, 카메라 사용 목적은 LocalScan.xcodeproj와 LocalScan/Resources/Info.plist를 확인했다. 앱은 출시 준비 중이며 공개 스토어 주소는 등록하지 않았다.
- 지원 안내는 LocalScan/UI의 LibraryView, CaptureReviewView, PageEditorView, DocumentDetailView, ProcessingSettingsView와 기기에서 확인한 화면 공유 종료 후 카메라 재진입 사례를 근거로 작성했다. 화면 공유가 모든 카메라 문제의 원인이라는 의미는 아니다.
- LocalScan/State/ScanStore.swift, Services/DocumentRepository.swift, 보정·인식 서비스, 사진 및 파일 선택기, TextReviewView와 Resources/PrivacyInfo.xcprivacy에서 기기 내 문서 처리, 설정, 보관·삭제, 공유, 클립보드와 추적 여부를 확인했다.
- 문의처는 WoozyLab 대표 메일 ycw012@naver.com이다. 운영자가 확인한 문의 메일 처리 기준은 “답변 완료 후 30일 이내 메일함과 휴지통에서 삭제”이다. 메일함 관리는 운영자가 담당한다.
- 웹 방문 정보 근거는 [GitHub Pages의 데이터 기록 안내](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)다.
- 아이콘은 종이쏙 AppIcon의 Jongissok.png, 문서 목록은 테스트 문서만 있는 iPhone Air 시뮬레이터 실행 화면이다.
- 지원과 개인정보 원문은 이 저장소의 content/sources/jongissok/2026-12-15/에 보존한다. 공개 문구를 변경하면 앱 동작과 운영 기준을 다시 확인한다.
