import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, useWindowDimensions } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StorageService } from '../services/StorageService';
import { COLORS, getRecommendedAmount, getScale } from '../utils/constants';

const getDateKey = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const getMoodEmoji = (count, recommended) => {
  if (!recommended || recommended <= 0) return '';
  const ratio = count / recommended;
  if (ratio <= 0.25) return '😢';
  if (ratio <= 0.5) return '😕';
  if (ratio <= 0.75) return '🙂';
  return '😄';
};

export default function CalendarScreen({ navigation }) {
  const { width: screenWidth } = useWindowDimensions();
  const scale = getScale(screenWidth);
  const paddingH = Math.max(20, Math.round(screenWidth * 0.05));
  const [dailyTotals, setDailyTotals] = useState({});
  const [age, setAge] = useState(null);
  const [firstInstallDate, setFirstInstallDate] = useState(null);
  const [todayHistory, setTodayHistory] = useState([]);
  const [todayCount, setTodayCount] = useState(0);
  const insets = useSafeAreaInsets();

  const loadData = async () => {
    const data = await StorageService.loadData();
    setDailyTotals(data.dailyTotals || {});
    setAge(data.age);
    setFirstInstallDate(data.firstInstallDate);
    const todayStr = new Date().toDateString();
    const todayItems = (data.history || []).filter(
      (item) => new Date(item.time).toDateString() === todayStr
    );
    setTodayHistory(todayItems);
    const totalMl = todayItems.reduce(
      (sum, item) => sum + (item.cupSizeAtTime || data.cupSize || 180),
      0
    );
    setTodayCount(totalMl);
  };

  const handleDeleteHistoryItem = async (itemId) => {
    const data = await StorageService.loadData();
    const newHistory = (data.history || []).filter((item) => item.id !== itemId);
    const todayStr = new Date().toDateString();
    const todayCountNew = newHistory.filter(
      (item) => new Date(item.time).toDateString() === todayStr
    ).length;
    const newData = { ...data, history: newHistory, waterCount: todayCountNew };
    await StorageService.saveData(newData);
    loadData();
  };

  useEffect(() => {
    loadData();
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const today = new Date();
  const todayKey = getDateKey(today);
  const year = today.getFullYear();
  const month = today.getMonth();
  const firstOfMonth = new Date(year, month, 1);
  const lastOfMonth = new Date(year, month + 1, 0);
  const startWeekday = firstOfMonth.getDay();
  const daysInMonth = lastOfMonth.getDate();
  const recommended = getRecommendedAmount(age || 0);

  const calendarCells = [];
  for (let i = 0; i < startWeekday; i += 1) {
    calendarCells.push({ key: `empty-${i}`, day: null });
  }
  for (let day = 1; day <= daysInMonth; day += 1) {
    const date = new Date(year, month, day);
    const key = getDateKey(date);
    const count = dailyTotals[key] || 0;
    
    // 앱 설치 날짜 ~ 오늘까지만 이모티콘 표시
    const shouldShowEmoji = firstInstallDate
      && key >= firstInstallDate
      && key <= todayKey;
    
    calendarCells.push({
      key,
      day,
      count,
      emoji: shouldShowEmoji ? getMoodEmoji(count, recommended) : '',
    });
  }

  return (
    <View style={styles.container}>
      <View style={[styles.header, { paddingTop: insets.top + 2, paddingHorizontal: paddingH }]}>
        <Text style={[styles.headerTitle, { fontSize: Math.round(24 * scale) }]}>캘린더</Text>
      </View>

      <ScrollView contentContainerStyle={[styles.content, { padding: paddingH }]}>
        {/* 오늘의 기록 */}
        <View style={styles.todaySection}>
          <Text style={styles.sectionTitle}>오늘의 기록</Text>
          <View style={styles.todayCard}>
            <View style={styles.todayCountContainer}>
              <Text style={styles.todayCountLabel}>오늘 마신 물</Text>
              <Text style={styles.todayCountValue}>{todayCount}ml</Text>
            </View>
            {todayHistory.length > 0 ? (
              <View style={styles.todayHistoryList}>
                {[...todayHistory]
                  .sort((a, b) => new Date(b.time) - new Date(a.time))
                  .map((item) => (
                    <View key={item.id} style={styles.historyItem}>
                      <Text style={styles.historyTime}>
                        {new Date(item.time).toLocaleTimeString('ko-KR', {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </Text>
                      <View style={styles.historyItemRight}>
                        <Text style={styles.historyAmount}>💧 {item.amount}잔</Text>
                        <TouchableOpacity
                          onPress={() => handleDeleteHistoryItem(item.id)}
                          style={styles.deleteButton}
                          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                        >
                          <Text style={styles.deleteIcon}>🗑️</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  ))}
              </View>
            ) : (
              <Text style={styles.noHistoryText}>아직 기록이 없습니다</Text>
            )}
          </View>
        </View>

        {/* 월별 기록 */}
        <View style={styles.monthSection}>
          <Text style={styles.sectionTitle}>월별 기록</Text>
          <Text style={styles.monthTitle}>
            {today.toLocaleDateString('ko-KR', { year: 'numeric', month: 'long' })}
          </Text>
          <View style={styles.weekRow}>
            {['일', '월', '화', '수', '목', '금', '토'].map((label) => (
              <Text key={label} style={styles.weekdayText}>
                {label}
              </Text>
            ))}
          </View>
          <View style={styles.grid}>
            {calendarCells.map((cell) => (
              <View key={cell.key} style={styles.cell}>
                {cell.day ? (
                  <>
                    <Text style={styles.dayText}>{cell.day}</Text>
                    <Text style={styles.emojiText}>{cell.emoji}</Text>
                    {cell.emoji && <Text style={styles.countText}>{cell.count}잔</Text>}
                  </>
                ) : null}
              </View>
            ))}
          </View>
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
  content: {
    padding: 20,
  },
  todaySection: {
    marginBottom: 30,
  },
  monthSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textDark,
    marginBottom: 12,
  },
  todayCard: {
    backgroundColor: '#f8f9fa',
    borderRadius: 16,
    padding: 20,
  },
  todayCountContainer: {
    alignItems: 'center',
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    marginBottom: 15,
  },
  todayCountLabel: {
    fontSize: 14,
    color: COLORS.textLight,
    marginBottom: 4,
  },
  todayCountValue: {
    fontSize: 32,
    fontWeight: '700',
    color: COLORS.primary,
  },
  todayHistoryList: {
    gap: 8,
  },
  historyItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: COLORS.white,
    borderRadius: 8,
  },
  historyItemRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  historyTime: {
    fontSize: 14,
    color: COLORS.textDark,
    fontWeight: '500',
  },
  historyAmount: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: '600',
  },
  deleteButton: {
    padding: 4,
  },
  deleteIcon: {
    fontSize: 18,
  },
  noHistoryText: {
    fontSize: 14,
    color: COLORS.textLight,
    textAlign: 'center',
    paddingVertical: 10,
  },
  monthTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textDark,
    textAlign: 'center',
    marginBottom: 16,
  },
  weekRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  weekdayText: {
    width: '14.28%',
    textAlign: 'center',
    fontSize: 12,
    color: COLORS.textLight,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  cell: {
    width: '14.28%',
    paddingVertical: 10,
    alignItems: 'center',
  },
  dayText: {
    fontSize: 13,
    color: COLORS.textDark,
  },
  emojiText: {
    fontSize: 18,
    marginTop: 4,
  },
  countText: {
    fontSize: 11,
    color: COLORS.primary,
    marginTop: 2,
  },
});
