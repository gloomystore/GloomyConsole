#!/bin/bash

# GloomyConsole Version Updater

set -e

# 스크립트가 있는 디렉토리로 이동
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

# 현재 버전 읽기
CURRENT_VERSION=$(grep -o '"version"[[:space:]]*:[[:space:]]*"[^"]*"' package.json | head -1 | grep -o '"[^"]*"$' | tr -d '"')
CURRENT_VERSION_CODE=$(grep -o 'versionCode[[:space:]]*[0-9]*' android/app/build.gradle | grep -o '[0-9]*')

# 새 버전 입력 받기
read -p "version (now: $CURRENT_VERSION): " NEW_VERSION

# 버전 형식 검증 (x.y.z)
if ! [[ "$NEW_VERSION" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]]; then
    echo "error: invalid version format (ex: 1.0.1)"
    exit 1
fi

# 버전코드 자동 계산 (x.y.z → xxyyzz)
IFS='.' read -r MAJOR MINOR PATCH <<< "$NEW_VERSION"
NEW_VERSION_CODE=$((MAJOR * 10000 + MINOR * 100 + PATCH))

# 1. package.json 업데이트
sed -i '' "s/\"version\": \"$CURRENT_VERSION\"/\"version\": \"$NEW_VERSION\"/" package.json

# 2. android/app/build.gradle 업데이트
sed -i '' "s/versionCode $CURRENT_VERSION_CODE/versionCode $NEW_VERSION_CODE/" android/app/build.gradle
sed -i '' "s/versionName \"$CURRENT_VERSION\"/versionName \"$NEW_VERSION\"/" android/app/build.gradle

# 3. ios/GloomyConsole/Info.plist 업데이트
sed -i '' "/<key>CFBundleShortVersionString<\/key>/,/<string>.*<\/string>/ s/<string>.*<\/string>/<string>$NEW_VERSION<\/string>/" ios/GloomyConsole/Info.plist
sed -i '' "/<key>CFBundleVersion<\/key>/,/<string>.*<\/string>/ s/<string>.*<\/string>/<string>$NEW_VERSION_CODE<\/string>/" ios/GloomyConsole/Info.plist

# 4. latest.json 생성/업데이트 (GitHub Pages용)
TODAY=$(date +"%Y-%m-%d")
cat > latest.json << EOF
{
  "version": "$NEW_VERSION",
  "versionCode": $NEW_VERSION_CODE,
  "releaseDate": "$TODAY",
  "playStoreUrl": "https://play.google.com/store/apps/details?id=com.gloomyconsole",
  "appStoreUrl": "https://apps.apple.com/app/gloomy-console/id000000000",
  "releaseNotes": {
    "ko": "버전 $NEW_VERSION 업데이트",
    "en": "Version $NEW_VERSION update"
  }
}
EOF

echo "done: $CURRENT_VERSION → $NEW_VERSION (code: $CURRENT_VERSION_CODE → $NEW_VERSION_CODE)"
