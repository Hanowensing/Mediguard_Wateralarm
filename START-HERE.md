# 🚀 지금 바로 시작하기!

## ⚡ 가장 빠른 방법 (3단계)

### 1단계: Node.js 설치

터미널에서 실행:

```bash
# Homebrew가 있다면
brew install node

# Homebrew가 없다면
# https://nodejs.org 에서 다운로드
# 또는 Homebrew 설치:
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
brew install node
```

### 2단계: 프로젝트 생성 및 시작

```bash
# 현재 위치 확인
cd "/Users/hanhyeongjun/Desktop/메디가드_sub application"

# Expo 프로젝트 생성
npx create-expo-app WaterAlarmApp --template blank

# 프로젝트로 이동
cd WaterAlarmApp

# 모든 파일 복사
cp -r ../WaterAlarmApp-Native/* .
cp -r ../WaterAlarmApp-Native/.* . 2>/dev/null || true

# 자산 생성
python3 generate_assets.py

# 패키지 설치
npm install

# 개발 서버 시작
npm start
```

### 3단계: 모바일에서 테스트

1. **Expo Go 앱 설치**
   - iOS: App Store → "Expo Go"
   - Android: Play Store → "Expo Go"

2. **QR 코드 스캔**
   - 개발 서버 화면의 QR 코드 스캔
   - 앱이 자동으로 열림!

---

## 📱 배포하기

### 테스트 완료 후:

```bash
# EAS Build 설정
npm install -g eas-cli
eas login
eas build:configure

# iOS 빌드
eas build --platform ios

# Android 빌드
eas build --platform android

# 제출
eas submit --platform ios
eas submit --platform android
```

---

## ✅ 체크리스트

- [ ] Node.js 설치
- [ ] 프로젝트 생성
- [ ] 파일 복사
- [ ] 패키지 설치
- [ ] 개발 서버 실행
- [ ] 모바일 테스트
- [ ] 앱스토어 계정 생성
- [ ] 빌드 생성
- [ ] 배포

---

**지금 바로 시작하세요! 🚀**
