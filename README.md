# 🌙 GloomyConsole

**Android & iOS를 위한 강력한 모바일 JavaScript 콘솔**

전문가급 CodeMirror 에디터, 실시간 콘솔 출력, 코드 스니펫 관리 기능으로 모바일 기기에서 직접 JavaScript 코드를 작성하고 실행하며 디버깅하세요.

![License](docs/images/badge-license.svg)
![React Native](docs/images/badge-react-native.svg)
![Platform](docs/images/badge-platform.svg)

---

## ✨ 주요 기능

- 🎨 **Monaco 에디터** - 구문 강조 기능이 있는 전문가급 코드 에디터
- ⚡ **실시간 실행** - JavaScript 코드를 즉시 실행
- 📝 **콘솔 출력** - 로그, 에러, 경고 메시지 확인
- 💾 **자동 저장** - 30초마다 코드가 자동으로 저장됨
- ⏪ **실행 취소/다시 실행** - 50단계의 변경 이력 관리
- 📚 **스니펫 관리자** - 코드 스니펫 저장 및 정리
- 🌐 **오프라인 지원** - 완전한 오프라인 작동
- 🔄 **최신 JavaScript** - Babel을 통한 ES6+ 지원
- 🎯 **광고 없음** - 깔끔하고 집중할 수 있는 코딩 환경

---

## 📱 스크린샷

_(여기에 앱 스크린샷을 추가하세요)_

---

## 🚀 빠른 시작

### 사전 요구사항

시작하기 전에 다음 항목들이 설치되어 있는지 확인하세요:

#### macOS용:

- **Homebrew** - [여기서 설치](https://brew.sh/)
- **Node.js 20+** - `brew install node`
- **Watchman** - `brew install watchman`
- **JDK 17** - `brew install --cask zulu@17`
- **Android Studio** - `brew install --cask android-studio`
- **Xcode** - Mac App Store에서 설치 (iOS 빌드용)
- **CocoaPods** - `sudo gem install cocoapods` 또는 `brew install cocoapods`

#### Windows용:

- **Node.js 20+** - [여기서 다운로드](https://nodejs.org/)
- **JDK 17** - [여기서 다운로드](https://www.azul.com/downloads/?package=jdk#zulu)
- **Android Studio** - [여기서 다운로드](https://developer.android.com/studio)

> ⚠️ **참고:** iOS 빌드는 macOS에서만 가능합니다.

---

## 🛠️ 설치

### 1단계: 저장소 클론

```bash
git clone https://github.com/yourusername/GloomyConsole.git
cd GloomyConsole
```

### 2단계: 의존성 설치

```bash
npm install
```

### 3단계: iOS 의존성 설치 (macOS 전용)

```bash
cd ios && pod install && cd ..
```

> 💡 `pod install`이 실패하면 `pod repo update` 후 다시 시도하세요.

### 4단계: 환경 설정

#### macOS 설정

**1. Android Studio 설치**

```bash
brew install --cask android-studio
```

**2. Android SDK 구성**

Android Studio 실행:

- **"More Actions"** → **"SDK Manager"** 클릭
- **SDK Platforms** 탭:
  - ✅ Android 14.0 (API 34)
  - ✅ Android 13.0 (API 33)
- **SDK Tools** 탭:
  - ✅ Android SDK Build-Tools
  - ✅ Android SDK Command-line Tools
  - ✅ Android SDK Platform-Tools
  - ✅ Android Emulator
- **"Apply"** 클릭하고 설치 완료까지 대기

**3. 환경 변수 설정**

`~/.zshrc` (또는 bash 사용 시 `~/.bash_profile`)에 추가:

```bash
# Android 개발 환경
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/platform-tools
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/tools/bin

# Java
export JAVA_HOME=/Library/Java/JavaVirtualMachines/zulu-17.jdk/Contents/Home
```

변경사항 적용:

```bash
source ~/.zshrc
```

**4. 설치 확인**

```bash
node --version    # v18+ 표시되어야 함
java -version     # 17.x 표시되어야 함
adb --version     # Android Debug Bridge 버전 표시되어야 함
```

#### Windows 설정

**1. Android Studio 설치**

[developer.android.com/studio](https://developer.android.com/studio)에서 다운로드 및 설치

**2. Android SDK 구성**

Android Studio 실행:

- **"More Actions"** → **"SDK Manager"** 클릭
- **SDK Platforms** 탭:
  - ✅ Android 14.0 (API 34)
  - ✅ Android 13.0 (API 33)
- **SDK Tools** 탭:
  - ✅ Android SDK Build-Tools
  - ✅ Android SDK Command-line Tools
  - ✅ Android SDK Platform-Tools
  - ✅ Android Emulator
- **"Apply"** 클릭하고 설치 완료까지 대기

**3. 환경 변수 설정**

**시스템 속성** → **환경 변수** 열기

다음 변수 추가:

```
ANDROID_HOME: C:\\Users\\사용자이름\\AppData\\Local\\Android\\Sdk
JAVA_HOME: C:\\Program Files\\Zulu\\zulu-17
```

**Path**에 추가:

```
%ANDROID_HOME%\\platform-tools
%ANDROID_HOME%\\emulator
%ANDROID_HOME%\\tools
%ANDROID_HOME%\\tools\\bin
%JAVA_HOME%\\bin
```

**4. 설치 확인**

명령 프롬프트 열기:

```cmd
node --version    # v18+ 표시되어야 함
java -version     # 17.x 표시되어야 함
adb --version     # Android Debug Bridge 버전 표시되어야 함
```

---

## 📱 앱 실행하기

### Android 실행

#### 옵션 1: Android 에뮬레이터 사용 (권장)

**1. 에뮬레이터 생성**

Android Studio 열기:

- **Tools** → **Device Manager**
- **"Create Device"** 클릭
- **Pixel 5** 선택 → **Next**
- **Tiramisu (API 33)** 선택 → **Next**
- 이름: `Pixel_5_API_33`
- **Finish** 클릭

**2. 에뮬레이터 시작**

#### macOS:

```bash
emulator -avd Pixel_5_API_33 &
```

#### Windows:

```cmd
emulator -avd Pixel_5_API_33
```

또는 Android Studio GUI 사용: **Device Manager** → ▶️ 버튼 클릭

**3. Metro 번들러 시작**

```bash
npm start
```

**4. 앱 실행 (새 터미널에서)**

#### macOS:

```bash
# 환경 변수 설정 (.zshrc에 없는 경우)
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/platform-tools

# 실행
npm run android
```

#### Windows:

```cmd
npm run android
```

앱이 자동으로 에뮬레이터에 설치되고 실행됩니다!

#### 옵션 2: 실제 Android 기기 사용

**1. USB 디버깅 활성화**

안드로이드 기기에서:

- **설정** → **휴대전화 정보**
- **빌드 번호**를 7번 탭 (개발자 옵션 활성화)
- **설정** → **개발자 옵션**으로 돌아가기
- **USB 디버깅** 활성화

**2. 기기 연결**

USB로 연결 후 확인:

```bash
adb devices
# 다음과 같이 표시되어야 함: List of devices attached
#                           XXXXXX    device
```

**3. 앱 실행**

```bash
# 터미널 1: Metro
npm start

# 터미널 2: 빌드 & 설치
npm run android
```

### iOS 실행 (macOS 전용)

#### 옵션 1: iOS 시뮬레이터 사용 (권장)

**1. Xcode 명령줄 도구 설치**

```bash
xcode-select --install
```

**2. 시뮬레이터 시작**

Xcode 열기:
- **Xcode** → **Open Developer Tool** → **Simulator**
- 또는 터미널에서: `open -a Simulator`

**3. Metro 번들러 시작**

```bash
npm start
```

**4. 앱 실행 (새 터미널에서)**

```bash
npm run ios
```

특정 시뮬레이터 지정:

```bash
npm run ios -- --simulator="iPhone 15 Pro"
```

#### 옵션 2: 실제 iOS 기기 사용

**1. Apple Developer 계정 설정**

Xcode에서:
- **Xcode** → **Settings** → **Accounts**
- Apple ID 추가 (무료 계정도 가능)

**2. 프로젝트 설정**

Xcode에서 `ios/GloomyConsole.xcworkspace` 열기:
- **Signing & Capabilities** 탭 선택
- **Team** 선택 (본인 Apple ID)
- **Bundle Identifier**가 고유한지 확인

**3. 기기 연결 및 실행**

```bash
# Metro 시작
npm start

# 기기에서 실행
npm run ios -- --device
```

또는 Xcode에서 직접:
- 상단에서 연결된 기기 선택
- ▶️ (Run) 버튼 클릭

---

## 🎮 앱 사용법

### 에디터 화면

1. **코드 작성** - CodeMirror 에디터에서 JavaScript 입력
2. **코드 실행** - "Run Code" 버튼 클릭
3. **결과 확인** - 출력 패널에서 콘솔 로그 확인
4. **실행 취소/다시 실행** - ⟲ ⟳ 버튼으로 히스토리 탐색
5. **저장** - 💾 버튼을 눌러 스니펫으로 저장

### 코드 예제

```javascript
// 기본 로깅
console.log('안녕하세요, 세계!');

// 변수와 함수
const add = (a, b) => a + b;
console.log('2 + 3 =', add(2, 3));

// 배열과 반복문
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(n => n * 2);
console.log('2배:', doubled);

// 객체
const user = {
  name: '홍길동',
  age: 30,
  greet() {
    console.log(`안녕하세요, 저는 ${this.name}입니다`);
  },
};
user.greet();

// 에러 처리
try {
  throw new Error('이것은 에러입니다!');
} catch (e) {
  console.error(e.message);
}

// 경고
console.warn('이것은 경고입니다!');
```

### 기능 설명

#### 자동 저장

- 코드가 30초마다 자동으로 저장됩니다
- 앱을 다시 열면 복원됩니다

#### 실행 취소/다시 실행

- 최대 50단계의 히스토리 저장
- ⟲를 눌러 실행 취소, ⟳를 눌러 다시 실행

#### 스니펫

- 자주 사용하는 코드 저장
- Snippets 탭에서 접근
- 탭하여 에디터에 로드

---

## 🔧 개발

### 프로젝트 구조

```
GloomyConsole/
├── src/
│   ├── components/
│   │   ├── CodeEditor.tsx        # Monaco 에디터 래퍼
│   │   └── ConsoleOutput.tsx     # 콘솔 출력 디스플레이
│   ├── screens/
│   │   ├── EditorScreen.tsx      # 메인 에디터 화면
│   │   └── SnippetsScreen.tsx    # 저장된 스니펫
│   ├── hooks/
│   │   └── useCodeHistory.ts     # 실행 취소/다시 실행 로직
│   ├── services/
│   │   └── StorageService.ts     # AsyncStorage 래퍼
│   └── App.tsx                   # 루트 컴포넌트
├── android/                       # Android 네이티브 코드
├── ios/                          # iOS 네이티브 코드
└── package.json
```

### 주요 기술

- **React Native 0.76** - 크로스플랫폼 모바일 프레임워크
- **CodeMirror 6** - 코드 에디터 (WebView 사용)
- **Babel Standalone** - ES6+ 트랜스파일
- **AsyncStorage** - 로컬 데이터 저장
- **React Navigation** - Drawer 네비게이션
- **React Native Vector Icons** - Material 아이콘
- **React Native WebView** - 코드 에디터 및 실행 엔진

### 사용 가능한 스크립트

```bash
# Metro 번들러 시작
npm start

# Android에서 실행
npm run android

# iOS에서 실행 (macOS 전용)
npm run ios

# iOS 특정 시뮬레이터에서 실행
npm run ios -- --simulator="iPhone 15 Pro"

# 테스트 실행
npm test

# 코드 린팅
npm run lint

# 타입 체크
npx tsc --noEmit
```

### 디버깅

#### Metro 로그

모든 `console.log()` 구문이 Metro 터미널에 표시됩니다.

#### Chrome DevTools (WebView용)

1. Chrome 열기
2. `chrome://inspect` 이동
3. "WebView in com.gloomyconsole" 찾기
4. **"inspect"** 클릭
5. Elements, Console, Network 탭 사용

#### React Native DevTools

앱에서:

- `Cmd + M` (macOS) 또는 `Ctrl + M` (Windows) 누르기
- "Debug" 또는 "Show DevTools" 선택

---

## 🐛 문제 해결

### 일반적인 문제

#### "Unable to load script" 오류

```bash
# 캐시 삭제 후 재시작
npm start -- --reset-cache

# 다른 터미널에서
npm run android
```

#### "SDK location not found" 오류

```bash
# macOS
echo "sdk.dir=$HOME/Library/Android/sdk" > android/local.properties

# Windows
echo sdk.dir=C:\\\\Users\\\\사용자이름\\\\AppData\\\\Local\\\\Android\\\\Sdk > android\\local.properties
```

#### "adb: command not found" (macOS)

```bash
# ~/.zshrc에 추가
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/platform-tools

# 적용
source ~/.zshrc
```

#### "adb: command not found" (Windows)

시스템 환경 변수 Path에 추가:

```
C:\\Users\\사용자이름\\AppData\\Local\\Android\\Sdk\\platform-tools
```

#### Metro 포트가 이미 사용 중

```bash
# 8081 포트를 사용하는 프로세스 찾기
lsof -i :8081  # macOS
netstat -ano | findstr :8081  # Windows

# 프로세스 종료
kill -9 <PID>  # macOS
taskkill /PID <PID> /F  # Windows

# 또는 다른 포트 사용
npm start -- --port 8888
npm run android -- --port 8888
```

#### Gradle 빌드 실패

```bash
# 클린 빌드
cd android
./gradlew clean  # macOS
gradlew.bat clean  # Windows
cd ..

# 재빌드
npm run android
```

#### CocoaPods 설치 실패 (iOS)

```bash
# CocoaPods 캐시 삭제
cd ios
pod cache clean --all
rm -rf Pods
rm Podfile.lock

# 다시 설치
pod repo update
pod install
cd ..
```

#### Xcode 빌드 오류 "No bundle URL present"

```bash
# Metro가 실행 중인지 확인
npm start

# 다른 터미널에서
npm run ios
```

#### iOS 시뮬레이터가 느림

Xcode에서:
- **Product** → **Destination** → 더 낮은 iOS 버전의 시뮬레이터 선택
- 또는 실제 기기 사용 권장

#### "Signing requires a development team" 오류

Xcode에서 `ios/GloomyConsole.xcworkspace` 열기:
- **Signing & Capabilities** 탭
- **Team** 드롭다운에서 본인 Apple ID 선택

#### 앱 실행 시 충돌

```bash
# 모든 캐시 삭제
rm -rf node_modules  # macOS
rmdir /s /q node_modules  # Windows

rm -rf android/app/build  # macOS
rmdir /s /q android\\app\\build  # Windows

npm install
npm run android
```

---

## 📦 프로덕션 빌드

### 릴리스 APK 생성

**1. Keystore 생성**

```bash
cd android/app
keytool -genkeypair -v -storetype PKCS12 -keystore my-release-key.keystore -alias my-key-alias -keyalg RSA -keysize 2048 -validity 10000
```

**2. Gradle 설정**

`android/gradle.properties` 편집:

```properties
RELEASE_STORE_FILE=my-release-key.keystore
RELEASE_KEY_ALIAS=my-key-alias
RELEASE_STORE_PASSWORD=비밀번호
RELEASE_KEY_PASSWORD=비밀번호
```

`android/app/build.gradle` 편집:

```gradle
android {
    signingConfigs {
        release {
            if (project.hasProperty('RELEASE_STORE_FILE')) {
                storeFile file(RELEASE_STORE_FILE)
                storePassword RELEASE_STORE_PASSWORD
                keyAlias RELEASE_KEY_ALIAS
                keyPassword RELEASE_KEY_PASSWORD
            }
        }
    }
    buildTypes {
        release {
            signingConfig signingConfigs.release
            minifyEnabled true
            shrinkResources true
            proguardFiles getDefaultProguardFile('proguard-android-optimize.txt'), 'proguard-rules.pro'
        }
    }
}
```

**3. 릴리스 APK 빌드**

```bash
cd android
./gradlew assembleRelease  # macOS
gradlew.bat assembleRelease  # Windows
```

APK 위치: `android/app/build/outputs/apk/release/app-release.apk`

**4. AAB 생성 (Play Store용)**

```bash
cd android
./gradlew bundleRelease  # macOS
gradlew.bat bundleRelease  # Windows
```

AAB 위치: `android/app/build/outputs/bundle/release/app-release.aab`

### iOS 릴리스 빌드 (macOS 전용)

**1. Apple Developer Program 가입**

- [developer.apple.com](https://developer.apple.com/programs/) 에서 등록 (연 $99)
- App Store 배포에 필수

**2. Xcode에서 Archive 생성**

```bash
# Xcode에서 프로젝트 열기
open ios/GloomyConsole.xcworkspace
```

Xcode에서:
- 상단 기기 선택에서 **"Any iOS Device (arm64)"** 선택
- **Product** → **Archive** 클릭
- 빌드 완료까지 대기

**3. App Store Connect에 업로드**

Archive 완료 후:
- **Organizer** 창이 자동으로 열림
- **Distribute App** 클릭
- **App Store Connect** 선택
- 지시에 따라 업로드

**4. TestFlight 또는 App Store 제출**

[App Store Connect](https://appstoreconnect.apple.com)에서:
- TestFlight: 내부/외부 테스터에게 배포
- App Store: 검토 제출

---

## 🚢 Google Play 출시

1. **개발자 계정 생성** - [play.google.com/console](https://play.google.com/console)
2. **앱 생성** - 앱 세부정보 입력
3. **AAB 업로드** - `app-release.aab` 업로드
4. **스토어 등록정보 작성**:
   - 제목: GloomyConsole
   - 짧은 설명: 모바일 JavaScript 콘솔
   - 전체 설명: (주요 기능 섹션 참조)
   - 스크린샷: 최소 2개의 휴대전화 스크린샷
   - 앱 아이콘: 512x512 PNG
   - 기능 그래픽: 1024x500 PNG
5. **콘텐츠 등급** - 설문지 작성
6. **가격 책정** - 무료
7. **검토 제출**

---

## 🤝 기여하기

기여를 환영합니다! 다음 단계를 따라주세요:

1. 저장소 포크
2. 기능 브랜치 생성 (`git checkout -b feature/멋진기능`)
3. 변경사항 커밋 (`git commit -m '멋진 기능 추가'`)
4. 브랜치에 푸시 (`git push origin feature/멋진기능`)
5. Pull Request 열기

### 코드 스타일

- TypeScript 사용
- ESLint 규칙 준수
- hooks를 사용한 함수형 컴포넌트 사용
- 복잡한 로직에 주석 추가

---

## 📄 라이선스

이 프로젝트는 MIT 라이선스에 따라 라이선스가 부여됩니다 - 자세한 내용은 [LICENSE](LICENSE) 파일을 참조하세요.

---

## 🙏 감사의 말

- **Monaco Editor** - Microsoft의 훌륭한 코드 에디터
- **React Native Community** - 놀라운 도구와 라이브러리들
- **Babel** - ES6+ 트랜스파일
- **Material Icons** - 아름다운 아이콘

---

## 📧 연락처

**프로젝트 링크:** [https://github.com/yourusername/GloomyConsole](https://github.com/yourusername/GloomyConsole)

**이슈:** [https://github.com/yourusername/GloomyConsole/issues](https://github.com/yourusername/GloomyConsole/issues)

---

## 🗺️ 로드맵

- [x] iOS 지원
- [x] 테마 (다크 모드, 라이트 모드)
- [x] 객체 트리 탐색기 (Chrome DevTools 스타일)
- [ ] 코드 자동완성 제안
- [ ] 외부 라이브러리 import (lodash, moment 등)
- [ ] 코드 포매팅 (Prettier)
- [ ] 파일로 코드 내보내기
- [ ] QR 코드로 스니펫 공유
- [ ] 구문 오류 강조
- [ ] 다중 파일 지원
- [ ] Git 통합

---

## 📊 프로젝트 통계

![GitHub stars](docs/images/badge-github-stars.svg)
![GitHub forks](docs/images/badge-github-forks.svg)
![GitHub issues](docs/images/badge-github-issues.svg)
![GitHub pull requests](docs/images/badge-github-prs.svg)

---

**모바일 개발자를 위해 ❤️로 만들었습니다**
