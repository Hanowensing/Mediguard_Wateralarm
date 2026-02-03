import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Animated,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { StorageService } from '../services/StorageService';
import { NotificationService } from '../services/NotificationService';
import WaterButton from '../components/WaterButton';
import WaterDropAnimation from '../components/WaterDropAnimation';
import { COLORS, COOLDOWN_TIME, getRecommendedAmount, getScale } from '../utils/constants';
import { Image } from 'react-native';

// 캐릭터 이미지 import
const CHARACTER_IMAGES = {
  male: {
    lowest: require('../../assets/man_worst.png'),
    low: require('../../assets/man_bad.png'),
    high: require('../../assets/man_good.png'),
    highest: require('../../assets/man_best.png'),
  },
  female: {
    lowest: require('../../assets/woman_worst.png'),
    low: require('../../assets/woman_bad.png'),
    high: require('../../assets/woman_good.png'),
    highest: require('../../assets/woman_best.png'),
  },
};

const BASE_FACE_SIZE = 270;
const BASE_BUTTON_SIZE = 250;

// 현재 섭취량에 따라 캐릭터 이미지 결정
const getCharacterImage = (gender, history, cupSize, targetAmount) => {
  if (!gender || targetAmount === 0) {
    return CHARACTER_IMAGES.male.lowest;
  }
  
  // 실제 마신 양 계산 (각 기록의 cupSizeAtTime 사용)
  const currentAmount = history.reduce((sum, item) => sum + (item.cupSizeAtTime || cupSize), 0);
  const progress = currentAmount / targetAmount; // 진행률
  
  const images = CHARACTER_IMAGES[gender] || CHARACTER_IMAGES.male;
  
  if (progress < 0.25) return images.lowest;
  if (progress < 0.5) return images.low;
  if (progress < 0.75) return images.high;
  return images.highest;
};

export default function MainScreen({ navigation }) {
  const { width: screenWidth } = useWindowDimensions();
  const scale = getScale(screenWidth);
  const faceSize = Math.round(BASE_FACE_SIZE * scale);
  const buttonSize = Math.round(BASE_BUTTON_SIZE * scale);
  const [data, setData] = useState(null);
  const [lastClickTime, setLastClickTime] = useState(0);
  const [drops, setDrops] = useState([]);
  const insets = useSafeAreaInsets();
  const paddingH = Math.max(20, Math.round(screenWidth * 0.05));
  const todayFontSize = Math.round(36 * scale);
  const headerFontSize = Math.round(24 * scale);

  useEffect(() => {
    loadData();
    // 알람 스케줄링
    NotificationService.scheduleAlarms();
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const loadData = async () => {
    const loaded = await StorageService.loadData();
    setData(loaded);
  };

  const handleDrinkWater = async () => {
    const now = Date.now();

    // 1분 쿨타임 체크
    if (lastClickTime > 0 && (now - lastClickTime) < COOLDOWN_TIME) {
      const remaining = Math.ceil((COOLDOWN_TIME - (now - lastClickTime)) / 1000);
      Alert.alert('쿨타임', `${remaining}초 후에 다시 마실 수 있습니다.`);
      return;
    }

    setLastClickTime(now);
    
    const latest = await StorageService.loadData();

    // 물 섭취 기록
    const newData = { ...latest };
    newData.waterCount++; // 컵 수 증가

    const historyItem = {
      id: Date.now(),
      time: new Date().toISOString(),
      amount: 1, // 1잔
      cupSizeAtTime: newData.cupSize, // 해당 시점의 1회 섭취량 (ml) 저장
    };
    newData.history.push(historyItem);
    newData.lastDrinkTime = new Date().toISOString();

    await StorageService.saveData(newData);
    setData(newData);

    // 삼다수 애니메이션
    createWaterDrops();
  };

  const createWaterDrops = () => {
    const newDrops = [];
    // 120개의 삼다수 물병이 화면 전체에서 우수수 떨어짐 (기존 3배)
    for (let i = 0; i < 120; i++) {
      const id = Date.now() + i;
      const left = Math.random() * 100; // 0-100% (화면 전체)
      const delay = Math.random() * 500; // 0-500ms 지연으로 자연스러운 효과
      newDrops.push({ id, left, delay });
      
      // 2초 후 애니메이션 제거
      setTimeout(() => {
        setDrops(prev => prev.filter(drop => drop.id !== id));
      }, 2000);
    }
    setDrops(prev => [...prev, ...newDrops]);
  };

  if (!data) {
    return (
      <View style={styles.container}>
        <Text>로딩 중...</Text>
      </View>
    );
  }

  const recommended = getRecommendedAmount(data.age);

  return (
    <View style={styles.container}>
      {/* 화면 전체 기준 물방울 애니메이션 */}
      {drops.map(drop => (
        <WaterDropAnimation
          key={drop.id}
          visible={true}
          left={drop.left}
          delay={drop.delay || 0}
        />
      ))}
      
      {/* 헤더 - 전체 너비, 패딩만 적응형 */}
      <View style={[styles.header, { paddingTop: insets.top + 10, paddingHorizontal: paddingH }]}>
        <Text style={[styles.headerTitle, { fontSize: headerFontSize }]}>홈</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Settings')}>
          <Text style={[styles.settingsIcon, { fontSize: headerFontSize }]}>⚙️</Text>
        </TouchableOpacity>
      </View>

      {/* 얼굴·물 버튼·오늘 섭취량 - 화면 너비에 맞춰 스케일 */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[styles.centerContent, { paddingHorizontal: paddingH }]}
        showsVerticalScrollIndicator={false}
      >
        {/* 얼굴 - 스케일 적용 */}
        <View style={[styles.personIconContainer, { width: faceSize, height: faceSize, marginBottom: Math.round(9 * scale) }]}>
          <Image
            source={getCharacterImage(data.gender, data.history, data.cupSize, data.targetAmount)}
            style={{ width: faceSize, height: faceSize }}
            resizeMode="contain"
          />
        </View>

        {/* 물 버튼 - iPad에서 크기 확대 */}
        <View style={[styles.buttonWrapper, { marginBottom: Math.round(24 * scale) }]}>
          <WaterButton
            onPress={handleDrinkWater}
            disabled={lastClickTime && (Date.now() - lastClickTime) < COOLDOWN_TIME}
            currentAmount={data.history.reduce((sum, item) => sum + (item.cupSizeAtTime || data.cupSize), 0)}
            targetAmount={data.targetAmount}
            size={buttonSize}
          />
        </View>

        {/* 오늘 섭취량 - 폰트 스케일 */}
        <View style={styles.todayCount}>
          <Text style={[styles.todayLabel, { fontSize: Math.round(14 * scale) }]}>오늘</Text>
          <Text style={[styles.todayValue, { fontSize: todayFontSize }]}>
            {data.history.reduce((sum, item) => sum + (item.cupSizeAtTime || data.cupSize), 0)}ml / {data.targetAmount}ml
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 10,
    backgroundColor: COLORS.white,
  },
  headerTitle: {
    fontWeight: '600',
    color: COLORS.textDark,
  },
  settingsIcon: {
    color: COLORS.textLight,
  },
  scrollView: {
    flex: 1,
  },
  centerContent: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 14,
    paddingBottom: 24,
    minHeight: '100%',
  },
  personIconContainer: {
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  buttonWrapper: {
    alignSelf: 'center',
    alignItems: 'center',
  },
  todayCount: {
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 40,
    backgroundColor: 'transparent',
  },
  todayLabel: {
    color: COLORS.textLight,
    marginBottom: 4,
  },
  todayValue: {
    fontWeight: '700',
    color: COLORS.primary,
  },
});
