#!/bin/bash
# 앱 배포 자동 설치 스크립트

echo "🚀 물먹는 알람 앱 - 배포 준비 시작"
echo ""

# Node.js 확인
if ! command -v node &> /dev/null; then
    echo "❌ Node.js가 설치되어 있지 않습니다."
    echo "📦 Node.js 설치 중..."
    
    # macOS
    if [[ "$OSTYPE" == "darwin"* ]]; then
        if command -v brew &> /dev/null; then
            brew install node
        else
            echo "Homebrew가 설치되어 있지 않습니다."
            echo "다음 명령어로 Node.js를 설치하세요:"
            echo "  brew install node"
            echo "또는 https://nodejs.org 에서 다운로드하세요."
            exit 1
        fi
    else
        echo "Node.js를 수동으로 설치해주세요: https://nodejs.org"
        exit 1
    fi
fi

echo "✅ Node.js 설치 확인: $(node -v)"
echo ""

# Expo CLI 설치
echo "📦 Expo CLI 설치 중..."
npm install -g expo-cli eas-cli

echo ""
echo "✅ 설치 완료!"
echo ""
echo "다음 단계:"
echo "1. npx create-expo-app WaterAlarmApp --template blank"
echo "2. cd WaterAlarmApp"
echo "3. 이 폴더의 파일들을 복사"
echo "4. npm install"
echo "5. npm start"
