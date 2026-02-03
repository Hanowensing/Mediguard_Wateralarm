import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'waterAlarmData';

const getDateKey = (date = new Date()) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const applyDailyRollover = (data) => {
  const todayString = new Date().toDateString();
  const lastDate = data.lastDate || todayString;

  if (lastDate !== todayString) {
    const lastDateKey = getDateKey(new Date(lastDate));
    data.dailyTotals = data.dailyTotals || {};
    data.dailyTotals[lastDateKey] = data.waterCount || 0;
    data.waterCount = 0;
    data.moodLevel = 0;
    data.history = [];
    data.lastDate = todayString;
  }

  return data;
};

export const StorageService = {
  // 데이터 로드
  async loadData() {
    try {
      const saved = await AsyncStorage.getItem(STORAGE_KEY);
      if (saved) {
        const data = JSON.parse(saved);
        data.dailyTotals = data.dailyTotals || {};
        // 앱 설치 날짜가 없으면 현재 날짜로 설정
        if (!data.firstInstallDate) {
          data.firstInstallDate = getDateKey();
        }
        const normalized = applyDailyRollover(data);
        normalized.dailyTotals[getDateKey()] = normalized.waterCount || 0;
        return normalized;
      }
      
      return this.getDefaultData();
    } catch (error) {
      console.error('데이터 로드 오류:', error);
      return this.getDefaultData();
    }
  },

  // 데이터 저장
  async saveData(data) {
    try {
      const normalized = applyDailyRollover(data);
      normalized.lastDate = new Date().toDateString();
      normalized.dailyTotals = normalized.dailyTotals || {};
      normalized.dailyTotals[getDateKey()] = normalized.waterCount || 0;
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
      console.log('데이터 저장 완료');
    } catch (error) {
      console.error('데이터 저장 오류:', error);
    }
  },

  // 기본 데이터
  getDefaultData() {
    return {
      gender: null, // 'male' or 'female'
      targetAmount: 0, // ml 단위 (500, 1000, 2000, 3000)
      cupSize: 180, // ml 단위 (1회 섭취량)
      age: null,
      characterType: null,
      moodLevel: 0,
      waterCount: 0, // 오늘 마신 컵 수
      dailyTotals: {},
      history: [],
      lastDrinkTime: null,
      lastDate: new Date().toDateString(),
      alarmEnabled: true,
      firstInstallDate: getDateKey(), // 앱 설치 날짜 기록
    };
  },

  // 데이터 초기화
  async resetData() {
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
      return true;
    } catch (error) {
      console.error('데이터 초기화 오류:', error);
      return false;
    }
  },
};
