import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Image } from 'react-native';

export default function WaterDropAnimation({ visible, onComplete, left = 50, delay = 0 }) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      // 지연 시간 후 애니메이션 시작
      const timer = setTimeout(() => {
        Animated.parallel([
          Animated.timing(opacity, {
            toValue: 1,
            duration: 200,
            useNativeDriver: true,
          }),
          Animated.timing(translateY, {
            toValue: 800,
            duration: 1500,
            useNativeDriver: true,
          }),
        ]).start(() => {
          opacity.setValue(0);
          translateY.setValue(0);
          if (onComplete) onComplete();
        });
      }, delay);

      return () => clearTimeout(timer);
    }
  }, [visible, delay]);

  if (!visible) return null;

  return (
    <Animated.View
      style={[
        styles.drop,
        {
          left: `${left}%`,
          opacity,
          transform: [{ translateY }],
        },
      ]}
    >
      <Image
        source={require('../../assets/samdasoo.png')}
        style={styles.image}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  drop: {
    position: 'absolute',
    top: 0,
    width: 32,
    height: 72,
    zIndex: 1000,
  },
  image: {
    width: 32,
    height: 72,
  },
});
