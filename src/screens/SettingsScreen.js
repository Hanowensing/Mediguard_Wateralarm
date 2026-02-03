import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Switch,
  Alert,
  TextInput,
  ScrollView,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StorageService } from '../services/StorageService';
import { NotificationService } from '../services/NotificationService';
import { COLORS } from '../utils/constants';

export default function SettingsScreen({ navigation }) {
  const [data, setData] = useState(null);
  const [alarmEnabled, setAlarmEnabled] = useState(true);
  const insets = useSafeAreaInsets();

  useEffect(() => {
    loadData();
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const loadData = async () => {
    const loaded = await StorageService.loadData();
    setData(loaded);
    setAlarmEnabled(loaded.alarmEnabled);
  };

  const handleToggleAlarm = async (value) => {
    setAlarmEnabled(value);
    const newData = { ...data, alarmEnabled: value };
    await StorageService.saveData(newData);
    setData(newData);
    await NotificationService.toggleAlarms(value);
  };

  const handleChangeGender = () => {
    Alert.alert(
      '성별 변경',
      '성별을 선택해주세요',
      [
        { text: '취소', style: 'cancel' },
        {
          text: '남자',
          onPress: async () => {
            const newData = { ...data, gender: 'male' };
            await StorageService.saveData(newData);
            setData(newData);
            Alert.alert('변경 완료', '성별이 남자로 변경되었습니다.');
          },
        },
        {
          text: '여자',
          onPress: async () => {
            const newData = { ...data, gender: 'female' };
            await StorageService.saveData(newData);
            setData(newData);
            Alert.alert('변경 완료', '성별이 여자로 변경되었습니다.');
          },
        },
      ]
    );
  };

  const handleChangeTarget = () => {
    Alert.alert(
      '목표량 변경',
      '하루 목표량을 선택해주세요',
      [
        { text: '취소', style: 'cancel' },
        {
          text: '500ml',
          onPress: async () => {
            const newData = { ...data, targetAmount: 500 };
            await StorageService.saveData(newData);
            setData(newData);
            Alert.alert('변경 완료', '목표량이 500ml로 변경되었습니다.');
          },
        },
        {
          text: '1L',
          onPress: async () => {
            const newData = { ...data, targetAmount: 1000 };
            await StorageService.saveData(newData);
            setData(newData);
            Alert.alert('변경 완료', '목표량이 1L로 변경되었습니다.');
          },
        },
        {
          text: '2L',
          onPress: async () => {
            const newData = { ...data, targetAmount: 2000 };
            await StorageService.saveData(newData);
            setData(newData);
            Alert.alert('변경 완료', '목표량이 2L로 변경되었습니다.');
          },
        },
        {
          text: '3L',
          onPress: async () => {
            const newData = { ...data, targetAmount: 3000 };
            await StorageService.saveData(newData);
            setData(newData);
            Alert.alert('변경 완료', '목표량이 3L로 변경되었습니다.');
          },
        },
      ]
    );
  };

  const handleChangeCupSize = () => {
    Alert.prompt(
      '1회 섭취량 변경',
      '1회 섭취량을 입력해주세요 (ml)',
      [
        { text: '취소', style: 'cancel' },
        {
          text: '확인',
          onPress: async (value) => {
            const cupSize = parseInt(value);
            if (isNaN(cupSize) || cupSize <= 0 || cupSize > 1000) {
              Alert.alert('오류', '올바른 용량을 입력해주세요 (1-1000ml)');
              return;
            }
            const newData = { ...data, cupSize };
            await StorageService.saveData(newData);
            setData(newData);
            Alert.alert('변경 완료', `1회 섭취량이 ${cupSize}ml로 변경되었습니다.`);
          },
        },
      ],
      'plain-text',
      data.cupSize.toString()
    );
  };

  const handleReset = () => {
    Alert.alert(
      '데이터 초기화',
      '정말 모든 데이터를 초기화하시겠습니까? 이 작업은 되돌릴 수 없습니다.',
      [
        { text: '취소', style: 'cancel' },
        {
          text: '초기화',
          style: 'destructive',
          onPress: async () => {
            await StorageService.resetData();
            navigation.replace('AgeInput');
          },
        },
      ]
    );
  };

  if (!data) {
    return (
      <View style={styles.container}>
        <Text>로딩 중...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <Text style={styles.headerTitle}>설정</Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.closeButton}>✕</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        {/* 알람 설정 */}
        <View style={styles.settingItem}>
          <Text style={styles.settingLabel}>알람 사용</Text>
          <Switch
            value={alarmEnabled}
            onValueChange={handleToggleAlarm}
            trackColor={{ false: '#ddd', true: COLORS.primary }}
            thumbColor={COLORS.white}
          />
        </View>

        {/* 성별 */}
        <View style={styles.settingItem}>
          <Text style={styles.settingLabel}>
            성별: {data.gender === 'male' ? '남자' : '여자'}
          </Text>
          <TouchableOpacity style={styles.changeButton} onPress={handleChangeGender}>
            <Text style={styles.changeButtonText}>변경</Text>
          </TouchableOpacity>
        </View>

        {/* 목표량 */}
        <View style={styles.settingItem}>
          <Text style={styles.settingLabel}>
            목표량: {data.targetAmount >= 1000 ? `${data.targetAmount / 1000}L` : `${data.targetAmount}ml`}
          </Text>
          <TouchableOpacity style={styles.changeButton} onPress={handleChangeTarget}>
            <Text style={styles.changeButtonText}>변경</Text>
          </TouchableOpacity>
        </View>

        {/* 1회 섭취량 */}
        <View style={styles.settingItem}>
          <Text style={styles.settingLabel}>
            1회 섭취량: {data.cupSize}ml
          </Text>
          <TouchableOpacity style={styles.changeButton} onPress={handleChangeCupSize}>
            <Text style={styles.changeButtonText}>변경</Text>
          </TouchableOpacity>
        </View>

        {/* 캘린더 보기 */}
        <TouchableOpacity
          style={styles.settingItemButton}
          onPress={() => navigation.navigate('Calendar')}
        >
          <Text style={styles.settingLabel}>캘린더 보기</Text>
          <Text style={styles.settingChevron}>›</Text>
        </TouchableOpacity>

        {/* 데이터 초기화 */}
        <TouchableOpacity style={styles.resetButton} onPress={handleReset}>
          <Text style={styles.resetButtonText}>데이터 초기화</Text>
        </TouchableOpacity>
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
    paddingHorizontal: 20,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: COLORS.textDark,
  },
  closeButton: {
    fontSize: 24,
    color: COLORS.textLight,
  },
  content: {
    padding: 20,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f8f8f8',
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: COLORS.textDark,
  },
  settingItemButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f8f8f8',
  },
  settingChevron: {
    fontSize: 20,
    color: COLORS.textLight,
  },
  changeButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: COLORS.primary,
    borderRadius: 8,
  },
  changeButtonText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '500',
  },
  resetButton: {
    marginTop: 20,
    padding: 16,
    backgroundColor: '#ff6b6b',
    borderRadius: 10,
    alignItems: 'center',
  },
  resetButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '600',
  },
});
