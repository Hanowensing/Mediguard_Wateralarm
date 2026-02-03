import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { ALARM_HOURS } from '../utils/constants';

// 알림 핸들러 설정
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

export const NotificationService = {
  // 알림 권한 요청
  async requestPermissions() {
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('default', {
        name: 'default',
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: '#1e90ff',
      });
    }

    const { status } = await Notifications.requestPermissionsAsync();
    if (status !== 'granted') {
      console.log('알림 권한이 거부되었습니다.');
      return false;
    }
    return true;
  },

  // 알람 스케줄링 (09:00~21:00 매 시 정각)
  async scheduleAlarms() {
    // 기존 알람 모두 취소
    await Notifications.cancelAllScheduledNotificationsAsync();

    const hourlyMessages = {
      9: '☀️ 좋은 아침! 물 한 컵으로 몸 깨우기 💧',
      10: '💧 물 한 잔 타임! 지금 마시면 컨디션 좋아져요',
      11: '🧠 집중력 유지하려면 물 한 잔!',
      12: '🍽️ 점심 전후 물 한 컵 챙기기!',
      13: '🌤️ 오후 시작! 물 마시고 리셋해요 💦',
      14: '😌 나른해질 시간… 물 한 잔으로 깨어나기',
      15: '💧 지금 물 마시면 피로가 덜 쌓여요!',
      16: '🫗 수분 보충 체크! 물 한 컵 마셔요',
      17: '🏃‍♂️ 퇴근 전 마지막 스퍼트! 물로 에너지 충전',
      18: '🌆 저녁 시간! 오늘 수분 부족하지 않게 한 잔',
      19: '🍵 식사 후 물 한 잔, 속도 편해져요',
      20: '🌙 밤 되기 전 수분 보충! 물 한 잔 챙기기',
      21: '✅ 오늘 마지막 물 한 잔! 내일도 건강하게 💧',
    };

    // 09:00부터 21:00까지 매 시 정각 알람 설정
    for (let hour = ALARM_HOURS.start; hour <= ALARM_HOURS.end; hour++) {
      const message = hourlyMessages[hour] || '물을 섭취하셨나요? 건강을 위해 물을 마셔주세요!';
      await Notifications.scheduleNotificationAsync({
        content: {
          title: '💧 물 마실 시간!',
          body: message,
          sound: true,
          priority: Notifications.AndroidNotificationPriority.HIGH,
        },
        trigger: {
          hour: hour,
          minute: 0,
          repeats: true,
        },
      });
    }

    console.log(`알람이 설정되었습니다. ${ALARM_HOURS.start}:00~${ALARM_HOURS.end}:00 매 시 정각에 알람이 울립니다.`);
  },

  // 알람 취소
  async cancelAlarms() {
    await Notifications.cancelAllScheduledNotificationsAsync();
    console.log('모든 알람이 취소되었습니다.');
  },

  // 알람 활성화/비활성화
  async toggleAlarms(enabled) {
    if (enabled) {
      await this.scheduleAlarms();
    } else {
      await this.cancelAlarms();
    }
  },
};
