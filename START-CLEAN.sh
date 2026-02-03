#!/bin/bash
# 깨끗하게 시작하기

echo "🧹 기존 프로세스 정리 중..."

# 모든 expo 프로세스 종료
pkill -f "expo start" 2>/dev/null
pkill -f "node.*expo" 2>/dev/null

# 모든 포트 정리
lsof -ti:8081,8082,8083,19000 | xargs kill -9 2>/dev/null

sleep 2

echo "✅ 정리 완료!"
echo ""
echo "🚀 개발 서버 시작 중..."
echo ""

# 새 포트로 시작
npx expo start --port 19000
