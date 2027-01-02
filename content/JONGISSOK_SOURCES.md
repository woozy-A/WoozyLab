# 종이쏙 공개 정보 근거

## 2027-01-02 · 종이쏙 1.1

- 운영자가 공개를 요청한 종이쏙 1.1 자료를 기준으로 소개·지원·개인정보를 갱신했다. 앱은 출시 준비 상태다. 지원 메일, 문의 메일 보관 기간과 최초 시행일은 유지하고 방침 개정일은 사이트 갱신일로 표시했다.
- LocalScan 1.1의 AppStore/ko-KR/listing.md와 permissions.md를 바탕으로 LibraryView, FullFrameCamera, CaptureReviewView, PageEditorView, DocumentDetailView, TextReviewView와 JPEGExportView의 버튼 이름과 동작을 확인했다.
- AttachmentShortcuts, AttachmentToolView, AttachmentWorkspace, PhotoTools, PDFSizeReducer에서 사진·파일 선택, 15장 제한, 사진별·합계 제한, 외부 PDF 사본과 문서함 PDF의 차이, 임시 파일 정리 방식을 대조했다.
- Info.plist의 NSPhotoLibraryAddUsageDescription과 PhotoLibraryWriter의 추가 전용 요청을 확인했다. 사진 선택과 파일 앱 저장은 이 권한을 요청하지 않는다. 사진 저장의 권한 설명은 배포된 빌드 9 이후 다듬었으며 요청 범위는 같다.
- 가상 출장비 정산서와 영수증을 사용한 1.1 iPhone 화면 08-library, 01-review, 02-merge, 03-size를 660 × 1434 PNG로 줄였다. 사진 4장의 500 KB 한도는 해당 예시의 설정이다.
- 지원·개인정보 원문은 content/sources/jongissok/2027-01-02/에 보존한다. 이전 원문과 출처 기록도 유지했다.

## 2026-12-15 · 첫 공개

- 앱 표시명, iPhone·iPad 지원, 카메라 사용 목적은 LocalScan.xcodeproj와 LocalScan/Resources/Info.plist를 확인했다. 앱은 출시 준비 중이며 공개 스토어 주소는 등록하지 않았다.
- 지원 안내는 LocalScan/UI의 LibraryView, CaptureReviewView, PageEditorView, DocumentDetailView, ProcessingSettingsView와 기기에서 확인한 화면 공유 종료 후 카메라 재진입 사례를 근거로 작성했다. 화면 공유가 모든 카메라 문제의 원인이라는 의미는 아니다.
- LocalScan/State/ScanStore.swift, Services/DocumentRepository.swift, 보정·인식 서비스, 사진 및 파일 선택기, TextReviewView와 Resources/PrivacyInfo.xcprivacy에서 기기 내 문서 처리, 설정, 보관·삭제, 공유, 클립보드와 추적 여부를 확인했다.
- 문의처는 WoozyLab 대표 메일 ycw012@naver.com이다. 운영자가 확인한 문의 메일 처리 기준은 “답변 완료 후 30일 이내 메일함과 휴지통에서 삭제”이다. 메일함 관리는 운영자가 담당한다.
- 웹 방문 정보 근거는 [GitHub Pages의 데이터 기록 안내](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)다.
- 아이콘은 종이쏙 AppIcon의 Jongissok.png, 문서 목록은 테스트 문서만 있는 iPhone Air 시뮬레이터 실행 화면이다.
- 지원과 개인정보 원문은 이 저장소의 content/sources/jongissok/2026-12-15/에 보존한다. 공개 문구를 변경하면 앱 동작과 운영 기준을 다시 확인한다.
