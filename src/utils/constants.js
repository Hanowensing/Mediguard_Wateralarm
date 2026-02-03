// 기준 너비 (iPhone), iPad 등에서는 이 비율로 스케일
export const BASE_WIDTH = 390;

// 화면 너비에 따른 스케일 (1.0 ~ 1.8, iPad에서 적당히 확대)
export const getScale = (width) => Math.min(Math.max(width / BASE_WIDTH, 1), 1.8);

// 앱 상수
export const COLORS = {
  primary: '#1e90ff',
  lightBlue: '#87ceeb',
  skyBlue: '#e0f4ff',
  deepBlue: '#0077be',
  textDark: '#2c3e50',
  textLight: '#95a5a6',
  background: '#f8fbff',
  white: '#ffffff',
};

export const COOLDOWN_TIME = 60000; // 1분 (밀리초)

export const ALARM_HOURS = {
  start: 9,
  end: 21,
};

// 나이별 권장 물 섭취량 (잔 단위, 1잔 = 250ml)
export const getRecommendedAmount = (age) => {
  if (age <= 8) return 3;
  if (age <= 18) return 4;
  if (age <= 74) return 4;
  return 4; // 75세 이상
};

// 기분 레벨 이모지
export const MOOD_EMOJIS = [
  '😢', '😔', '😕', '😐', '🙂',
  '😊', '😄', '😁', '🤗', '🤩'
];
