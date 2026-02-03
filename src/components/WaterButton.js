import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import Svg, { Circle, G } from 'react-native-svg';
import { COLORS } from '../utils/constants';

const BASE_SIZE = 250;
const BASE_STROKE = 14;

export default function WaterButton({ onPress, disabled, currentAmount = 0, targetAmount = 1, size: sizeProp }) {
  const [cooldown, setCooldown] = useState(0);
  const [scaleAnim] = useState(new Animated.Value(1));

  const SIZE = sizeProp ?? BASE_SIZE;
  const STROKE_WIDTH = Math.round(BASE_STROKE * (SIZE / BASE_SIZE));
  const RADIUS = SIZE / 2 - STROKE_WIDTH / 2;
  const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

  const progress = targetAmount > 0 ? Math.min(1, currentAmount / targetAmount) : 0;
  const strokeDasharray = `${progress * CIRCUMFERENCE} ${CIRCUMFERENCE}`;

  useEffect(() => {
    if (disabled) {
      setCooldown(60);
    }
  }, [disabled]);

  useEffect(() => {
    if (cooldown > 0) {
      const interval = setInterval(() => {
        setCooldown(prev => {
          if (prev <= 1) {
            clearInterval(interval);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [cooldown]);

  const handlePress = () => {
    if (disabled) return;

    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    setCooldown(60);
    onPress();
  };

  const SHADOW1 = SIZE + 12;
  const SHADOW2 = SIZE + 6;
  return (
    <Animated.View style={[styles.container, { transform: [{ scale: scaleAnim }] }]}>
      <View style={[styles.shadowLayer1, { width: SHADOW1, height: SHADOW1, borderRadius: SHADOW1 / 2 }]} />
      <View style={[styles.shadowLayer2, { width: SHADOW2, height: SHADOW2, borderRadius: SHADOW2 / 2 }]} />
      <TouchableOpacity
        onPress={handlePress}
        disabled={disabled && cooldown > 0}
        activeOpacity={0.8}
        style={styles.touchable}
      >
        <View style={[styles.button, { width: SIZE, height: SIZE, borderRadius: SIZE / 2 }]}>
          {/* 흰색 배경 원 */}
          <Svg width={SIZE} height={SIZE} style={[styles.svg, { position: 'absolute' }]}>
            <G transform={`rotate(-90, ${SIZE / 2}, ${SIZE / 2})`}>
              {/* 배경 링 (연한 회색, 진행 링이 잘 보이도록) */}
              <Circle
                cx={SIZE / 2}
                cy={SIZE / 2}
                r={RADIUS}
                stroke="#f0f0f0"
                strokeWidth={STROKE_WIDTH}
                fill="none"
              />
              {/* 진행 링 (파란색, 먹은 비율만큼) */}
              <Circle
                cx={SIZE / 2}
                cy={SIZE / 2}
                r={RADIUS}
                stroke={COLORS.primary}
                strokeWidth={STROKE_WIDTH}
                fill="none"
                strokeDasharray={strokeDasharray}
                strokeLinecap="round"
              />
            </G>
          </Svg>
          <View style={styles.iconWrap}>
            <Text style={[styles.icon, { fontSize: Math.round(75 * (SIZE / BASE_SIZE)) }]}>
              {disabled && cooldown > 0 ? `${cooldown}초` : '💧'}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  shadowLayer1: {
    position: 'absolute',
    backgroundColor: COLORS.primary,
    opacity: 0.15,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 0.5,
    shadowRadius: 35,
    elevation: 18,
  },
  shadowLayer2: {
    position: 'absolute',
    backgroundColor: COLORS.primary,
    opacity: 0.1,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.4,
    shadowRadius: 30,
    elevation: 15,
  },
  touchable: {
    zIndex: 10,
  },
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 15 },
    shadowOpacity: 0.6,
    shadowRadius: 30,
    elevation: 25,
  },
  svg: {
    position: 'absolute',
  },
  iconWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 75,
  },
});
