import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { COLORS } from '../utils/constants';

export default function HistoryList({ history, onDelete }) {
  const today = new Date().toDateString();
  const todayHistory = history
    .filter(item => new Date(item.time).toDateString() === today)
    .sort((a, b) => new Date(b.time) - new Date(a.time));

  if (todayHistory.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>아직 기록이 없습니다</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} nestedScrollEnabled>
      {todayHistory.map(item => {
        const time = new Date(item.time);
        const timeStr = time.toLocaleTimeString('ko-KR', {
          hour: '2-digit',
          minute: '2-digit',
        });

        return (
          <View key={item.id} style={styles.item}>
            <Text style={styles.time}>{timeStr}</Text>
            <View style={styles.right}>
              <Text style={styles.amount}>💧 {item.amount}잔</Text>
              <TouchableOpacity
                onPress={() => onDelete(item.id)}
                style={styles.deleteButton}
              >
                <Text style={styles.deleteIcon}>🗑️</Text>
              </TouchableOpacity>
            </View>
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    maxHeight: 96, // 2개 항목만 보이게
  },
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fafafa',
    padding: 12,
    marginBottom: 6,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#f0f0f0',
    minHeight: 48,
  },
  time: {
    fontSize: 14,
    color: COLORS.textLight,
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  amount: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.primary,
  },
  deleteButton: {
    padding: 4,
  },
  deleteIcon: {
    fontSize: 18,
  },
  emptyContainer: {
    padding: 20,
    alignItems: 'center',
  },
  emptyText: {
    color: COLORS.textLight,
  },
});
