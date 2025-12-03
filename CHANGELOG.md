# Changelog

이 프로젝트의 모든 주요 변경 사항이 이 파일에 기록됩니다.

형식은 [Keep a Changelog](https://keepachangelog.com/ko/1.0.0/)를 기반으로 하며,
이 프로젝트는 [Semantic Versioning](https://semver.org/lang/ko/)을 따릅니다.

## [Unreleased]

### 예정된 기능
- 코드 자동완성 제안
- 외부 라이브러리 import 지원
- 코드 포매팅 (Prettier)
- 파일로 코드 내보내기

---

## [1.0.0] - 2025-01-XX

### Added (추가됨)
- CodeMirror 6 기반 코드 에디터
  - JavaScript 구문 강조
  - 자동 들여쓰기
  - 괄호 자동 완성
- 실시간 JavaScript 코드 실행
  - console.log, console.warn, console.error 지원
  - async/await 지원
- 콘솔 출력 패널
  - Chrome DevTools 스타일 객체 탐색기
  - 로그 레벨별 색상 구분
- 코드 스니펫 관리
  - 무제한 스니펫 저장
  - 스니펫 이름 지정 및 검색
- 실행 취소/다시 실행
  - 50단계 히스토리 관리
- 다크/라이트 테마 지원
- Android 및 iOS 지원

### Technical
- React Native 0.76
- WebView 기반 에디터 구현
- AsyncStorage를 이용한 로컬 데이터 저장
- Babel Standalone을 이용한 ES6+ 트랜스파일

---

## 버전 형식

- **MAJOR**: 호환되지 않는 API 변경
- **MINOR**: 이전 버전과 호환되는 기능 추가
- **PATCH**: 이전 버전과 호환되는 버그 수정

## 변경 유형

- `Added` - 새로운 기능
- `Changed` - 기존 기능의 변경
- `Deprecated` - 곧 제거될 기능
- `Removed` - 제거된 기능
- `Fixed` - 버그 수정
- `Security` - 보안 취약점 수정
