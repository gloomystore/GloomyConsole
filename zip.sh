#!/bin/bash

# GloomyConsole Project Zipper
# 필요한 소스 파일만 압축합니다

set -e

# 색상 정의
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# 스크립트가 있는 디렉토리로 이동
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

# package.json에서 버전 읽기
VERSION=$(grep -o '"version"[[:space:]]*:[[:space:]]*"[^"]*"' package.json | grep -o '"[^"]*"$' | tr -d '"')
if [ -z "$VERSION" ]; then
    VERSION="1.0.0"
fi

# 프로젝트 이름
PROJECT_NAME="GloomyConsole"
TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
ZIP_NAME="${PROJECT_NAME}_v${VERSION}_${TIMESTAMP}.zip"

echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}  GloomyConsole Project Zipper${NC}"
echo -e "${BLUE}========================================${NC}"
echo ""
echo -e "${GREEN}Version:${NC} $VERSION"
echo -e "${GREEN}Output:${NC} $ZIP_NAME"
echo ""

echo -e "${YELLOW}Creating archive...${NC}"

# zip 생성 - 명시적으로 모든 제외 패턴 나열
zip -r "$ZIP_NAME" . \
    -x "*.zip" \
    -x "zip.sh" \
    -x "setup-project.sh" \
    \
    -x ".gitignore" \
    \
    -x "node_modules/*" \
    -x "node_modules" \
    \
    -x ".DS_Store" \
    -x "*/.DS_Store" \
    \
    -x "build/*" \
    -x "*/build/*" \
    \
    -x ".gradle/*" \
    -x "*/.gradle/*" \
    \
    -x ".idea/*" \
    -x ".idea" \
    \
    -x "*.iml" \
    \
    -x "local.properties" \
    \
    -x "*.hprof" \
    \
    -x ".cxx/*" \
    -x "*/.cxx/*" \
    -x "android/app/.cxx/*" \
    \
    -x ".kotlin/*" \
    -x "*/.kotlin/*" \
    \
    -x "*.keystore" \
    -x "!debug.keystore" \
    \
    -x "ios/Pods/*" \
    -x "ios/Pods" \
    \
    -x "ios/build/*" \
    -x "ios/build" \
    \
    -x "DerivedData/*" \
    -x "*/DerivedData/*" \
    \
    -x "xcuserdata/*" \
    -x "*/xcuserdata/*" \
    -x "*.xcuserstate" \
    \
    -x "*.pbxuser" \
    -x "*.mode1v3" \
    -x "*.mode2v3" \
    -x "*.perspectivev3" \
    -x "*.xccheckout" \
    -x "*.moved-aside" \
    -x "*.hmap" \
    -x "*.ipa" \
    -x ".xcode.env.local" \
    -x "*/.xcode.env.local" \
    \
    -x "vendor/bundle/*" \
    -x "vendor/bundle" \
    -x "vendor/*" \
    \
    -x "*.jsbundle" \
    \
    -x "npm-debug.log" \
    -x "yarn-error.log" \
    -x "*.log" \
    \
    -x ".metro-health-check*" \
    \
    -x "coverage/*" \
    -x "coverage" \
    \
    -x ".yarn/*" \
    \
    -x "fastlane/report.xml" \
    -x "fastlane/Preview.html" \
    -x "fastlane/screenshots/*" \
    -x "fastlane/test_output/*" \
    \
    -x "*.tmp" \
    -x "*.swp" \
    -x "*.swo" \
    -x "*~" \
    \
    -x ".env" \
    -x ".env.*" \
    -x "*.secret" \
    -x "*.pem" \
    -x "*.key" \
    -x "*.p12" \
    -x "*.mobileprovision" \
    \
    -x "android/app/build/*" \
    -x "android/build/*" \
    -x "android/.gradle/*" \
    -x "android/app/release/*" \
    -x "android/app/debug/*" \
    \
    -x "__tests__/*" \
    -x "*.test.js" \
    -x "*.test.ts" \
    -x "*.test.tsx" \
    -x "*.spec.js" \
    -x "*.spec.ts" \
    -x "*.spec.tsx"

# 결과 출력
if [ -f "$ZIP_NAME" ]; then
    SIZE=$(ls -lh "$ZIP_NAME" | awk '{print $5}')
    echo ""
    echo -e "${GREEN}========================================${NC}"
    echo -e "${GREEN}  Archive created successfully!${NC}"
    echo -e "${GREEN}========================================${NC}"
    echo -e "${GREEN}File:${NC} $ZIP_NAME"
    echo -e "${GREEN}Size:${NC} $SIZE"
    echo -e "${GREEN}Path:${NC} $SCRIPT_DIR/$ZIP_NAME"
    echo ""

    # 파일 개수 표시
    FILE_COUNT=$(unzip -l "$ZIP_NAME" 2>/dev/null | tail -1 | awk '{print $2}')
    echo -e "${BLUE}Total files in archive:${NC} $FILE_COUNT"
else
    echo -e "${RED}Error: Failed to create archive${NC}"
    exit 1
fi
