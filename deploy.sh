#!/bin/bash
# 앱 배포 자동화 스크립트

echo "📱 물먹는 알람 앱 배포"
echo ""

# 프로젝트 확인
if [ ! -f "package.json" ]; then
    echo "❌ package.json을 찾을 수 없습니다."
    echo "프로젝트 루트에서 실행해주세요."
    exit 1
fi

# EAS 로그인 확인
echo "🔐 EAS 로그인 확인..."
if ! eas whoami &> /dev/null; then
    echo "EAS에 로그인하세요:"
    eas login
fi

echo ""
echo "어떤 플랫폼을 배포하시겠습니까?"
echo "1) iOS"
echo "2) Android"
echo "3) 둘 다"
read -p "선택 (1-3): " choice

case $choice in
    1)
        echo "🍎 iOS 빌드 시작..."
        eas build --platform ios
        echo ""
        echo "빌드 완료 후 다음 명령어로 제출:"
        echo "eas submit --platform ios"
        ;;
    2)
        echo "🤖 Android 빌드 시작..."
        eas build --platform android
        echo ""
        echo "빌드 완료 후 다음 명령어로 제출:"
        echo "eas submit --platform android"
        ;;
    3)
        echo "🍎🤖 iOS & Android 빌드 시작..."
        eas build --platform all
        echo ""
        echo "빌드 완료 후 다음 명령어로 제출:"
        echo "eas submit --platform ios"
        echo "eas submit --platform android"
        ;;
    *)
        echo "잘못된 선택입니다."
        exit 1
        ;;
esac

echo ""
echo "✅ 배포 프로세스가 시작되었습니다!"
echo "빌드 완료까지 약 20-30분 소요됩니다."
