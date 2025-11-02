# Quiet Alarm - 조용한 알람 앱

React Native와 Expo를 사용하여 만든 조용한 알람 앱입니다. 소리 대신 진동과 화면 깜빡임으로 알림을 제공합니다.

## 주요 기능

### 1. 타이머
- 시간, 분, 초 단위로 시간 설정
- 시작, 일시정지, 재개, 리셋 기능
- 타이머 종료 시 조용한 알림 (진동 + 화면 깜빡임)

### 2. 스톱워치
- 시작, 일시정지, 리셋 기능
- 랩 타임 기록
- 가장 빠른/느린 랩 하이라이트
- 밀리초 단위 정확도

### 3. 조용한 알림
- 진동 패턴을 통한 알림
- 화면 전체 깜빡임 효과
- 햅틱 피드백 (iOS 및 지원되는 안드로이드 기기)

## 디자인

- 세련된 다크 모드 디자인
- 직관적인 사용자 인터페이스
- 크고 누르기 쉬운 버튼
- 부드러운 애니메이션 효과

## 프로젝트 구조

```
quiet-alarm/
├── App.js                      # 메인 앱 파일 (네비게이션)
├── src/
│   └── components/
│       ├── Timer.js            # 타이머 컴포넌트
│       └── Stopwatch.js        # 스톱워치 컴포넌트
├── assets/                     # 이미지 및 아이콘
├── app.json                    # Expo 설정
├── babel.config.js             # Babel 설정
└── package.json                # 의존성 목록
```

## 시작하기

### 필수 요구사항

- Node.js (v14 이상)
- npm 또는 yarn
- Expo CLI

### 설치

1. 의존성 설치:
```bash
npm install
```

또는

```bash
yarn install
```

### 실행

1. Expo 개발 서버 시작:
```bash
npm start
```

또는

```bash
expo start
```

2. 실행 방법:
   - **Android**: Expo Go 앱에서 QR 코드 스캔 또는 `npm run android`
   - **iOS**: Expo Go 앱에서 QR 코드 스캔 또는 `npm run ios` (macOS만 가능)

## 사용된 기술

- **React Native**: 크로스 플랫폼 모바일 앱 개발
- **Expo**: React Native 개발 플랫폼
- **Expo Haptics**: 햅틱 피드백 제공
- **React Navigation**: 화면 네비게이션
- **Vibration API**: 진동 알림

## 주요 의존성

```json
{
  "expo": "~51.0.0",
  "react-native": "0.74.0",
  "expo-haptics": "~13.0.1",
  "@react-navigation/native": "^6.1.9",
  "@react-navigation/bottom-tabs": "^6.5.11"
}
```

## 지원 플랫폼

- Android 5.0 (API 21) 이상
- iOS 13.0 이상

## 권한

### Android
- `VIBRATE`: 진동 알림 제공

### iOS
- 별도의 권한 불필요 (햅틱 피드백은 시스템 API 사용)

## 라이센스

MIT License

## 기여

이슈 및 풀 리퀘스트를 환영합니다!
