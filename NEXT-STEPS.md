# 🎯 지금 해야 할 일

## ✅ 완료된 것
- [x] Node.js 설치
- [x] 프로젝트 생성
- [x] 모든 파일 준비
- [x] 패키지 설치

---

## 📱 지금 바로 할 일 (순서대로)

### 1단계: 앱 테스트 (10분)

```bash
# 개발 서버 실행 (이미 실행 중일 수 있음)
npm start
```

**그 다음:**
1. 터미널에 QR 코드가 나타남
2. **Expo Go 앱 설치**
   - iOS: App Store에서 "Expo Go" 검색
   - Android: Play Store에서 "Expo Go" 검색
3. **QR 코드 스캔**
   - Expo Go 앱에서 QR 코드 스캔
   - 앱이 자동으로 열림!

**테스트할 것:**
- [ ] 나이 입력
- [ ] 물 버튼 클릭
- [ ] 쿨타임 작동 확인
- [ ] 히스토리 삭제
- [ ] 설정 화면

---

### 2단계: 앱스토어 계정 생성 (1일)

#### iOS App Store
1. https://developer.apple.com 접속
2. "Account" 클릭
3. "Enroll" 클릭
4. Apple ID로 로그인
5. 개발자 프로그램 가입 ($99/년)
6. 승인 대기 (1-2일)

#### Google Play Store
1. https://play.google.com/console 접속
2. Google 계정으로 로그인
3. 개발자 등록 ($25, 평생)
4. 즉시 사용 가능

---

### 3단계: EAS Build 설정 (5분)

```bash
# EAS 로그인 (처음 한 번만)
eas login

# 프로젝트 설정
eas build:configure
```

질문에 답변:
- Build profile: production
- iOS: Apple Developer 계정 연결
- Android: Google Play 계정 연결

---

### 4단계: 빌드 생성 (30분)

```bash
# iOS 빌드
eas build --platform ios

# Android 빌드
eas build --platform android

# 또는 둘 다
eas build --platform all
```

**빌드 완료까지:** 약 20-30분

---

### 5단계: 스크린샷 준비 (30분)

**필수!** 앱스토어 심사에 필요합니다.

#### iOS 스크린샷
- 6.7": 1290x2796 (iPhone 14 Pro Max)
- 6.5": 1242x2688 (iPhone 11 Pro Max)
- 5.5": 1242x2208 (iPhone 8 Plus)

**촬영 방법:**
1. Expo Go로 앱 실행
2. 시뮬레이터/실제 기기에서 캡처
3. 각 화면별로 1개씩

#### Android 스크린샷
- Phone: 1080x1920 (최소 2개)

---

### 6단계: 앱스토어 정보 작성 (1시간)

#### App Store Connect
1. https://appstoreconnect.apple.com
2. "내 앱" → "+" → "새 앱"
3. 입력할 정보:
   - 이름: 물먹는 알람
   - 기본 언어: 한국어
   - 번들 ID: com.mediguard.wateralarm
   - SKU: water-alarm-001
   - 카테고리: Health & Fitness
4. 앱 설명 작성
5. 스크린샷 업로드
6. 개인정보처리방침 URL

#### Play Console
1. https://play.google.com/console
2. "앱 만들기"
3. 입력할 정보:
   - 앱 이름: 물먹는 알람
   - 기본 언어: 한국어
   - 앱 또는 게임: 앱
   - 무료 또는 유료: 무료
4. 스토어 등록 정보 작성
5. 스크린샷 업로드
6. 개인정보처리방침 URL

---

### 7단계: 빌드 제출 (10분)

```bash
# iOS 제출
eas submit --platform ios

# Android 제출
eas submit --platform android
```

---

### 8단계: 심사 대기 (1-3일)

- **iOS**: 1-3일
- **Android**: 수 시간 ~ 1일

---

## 📋 우선순위 체크리스트

### 지금 바로 (오늘)
1. [ ] `npm start` 실행
2. [ ] Expo Go로 테스트
3. [ ] 모든 기능 확인

### 이번 주
4. [ ] 앱스토어 계정 생성
5. [ ] 스크린샷 촬영
6. [ ] 앱 설명 작성
7. [ ] 개인정보처리방침 작성

### 다음 주
8. [ ] EAS Build 설정
9. [ ] 빌드 생성
10. [ ] 앱스토어에 제출
11. [ ] 심사 대기

---

## 💡 팁

1. **테스트 먼저!**
   - 모든 기능이 작동하는지 확인
   - 버그 수정

2. **스크린샷은 나중에**
   - 앱이 완성된 후 촬영
   - 실제 기기에서 촬영 권장

3. **개인정보처리방침**
   - 간단한 웹페이지로 작성 가능
   - GitHub Pages 무료 호스팅 가능

---

## 🚀 빠른 경로

**가장 빠르게 배포하려면:**

1. 지금: `npm start` → 테스트
2. 오늘: 앱스토어 계정 생성
3. 내일: 스크린샷 촬영
4. 모레: 빌드 및 제출

**총: 3일 안에 제출 가능!**

---

**지금 바로 `npm start` 실행하고 테스트하세요! 🎉**
