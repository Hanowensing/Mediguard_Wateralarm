import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import AgeInputScreen from './src/screens/AgeInputScreen';
import MainScreen from './src/screens/MainScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import CalendarScreen from './src/screens/CalendarScreen';
import { StorageService } from './src/services/StorageService';
import { NotificationService } from './src/services/NotificationService';
import { View, useWindowDimensions } from 'react-native';
import { getScale } from './src/utils/constants';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// 홈 아이콘 컴포넌트
const HomeIcon = ({ color }) => (
  <View style={{ width: 28, height: 28, alignItems: 'center', justifyContent: 'center' }}>
    <View style={{ 
      width: 24, 
      height: 24, 
      backgroundColor: color,
      borderRadius: 6,
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative'
    }}>
      <View style={{ 
        position: 'absolute', 
        top: 4, 
        width: 12, 
        height: 12,
        backgroundColor: 'white',
        borderRadius: 6,
      }} />
    </View>
  </View>
);

// 캘린더 아이콘 컴포넌트
const CalendarIcon = ({ color }) => (
  <View style={{ width: 28, height: 28, alignItems: 'center', justifyContent: 'center' }}>
    <View style={{ 
      width: 24, 
      height: 24, 
      borderWidth: 2.5, 
      borderColor: color, 
      borderRadius: 4,
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <View style={{ 
        width: 16, 
        height: 2, 
        backgroundColor: color,
        marginTop: 6
      }} />
      <View style={{ 
        width: 16, 
        height: 2, 
        backgroundColor: color,
        marginTop: 3
      }} />
    </View>
  </View>
);

// 탭 네비게이터 컴포넌트 (iPad에서 탭바 크기 적응형)
function MainTabs() {
  const { width } = useWindowDimensions();
  const scale = getScale(width);
  const tabBarHeight = Math.round(70 * scale);
  const tabFontSize = Math.round(11 * scale);
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#4A90E2',
        tabBarInactiveTintColor: '#999',
        tabBarStyle: {
          position: 'absolute',
          bottom: 10,
          height: tabBarHeight,
          paddingBottom: Math.round(12 * scale),
          paddingTop: Math.round(8 * scale),
          borderTopWidth: 1,
          borderTopColor: '#f0f0f0',
        },
        tabBarLabelStyle: {
          fontSize: tabFontSize,
          fontWeight: '600',
          marginTop: -3,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={MainScreen}
        options={{
          tabBarLabel: '홈',
          tabBarIcon: ({ color }) => <HomeIcon color={color} />,
        }}
      />
      <Tab.Screen
        name="Calendar"
        component={CalendarScreen}
        options={{
          tabBarLabel: '캘린더',
          tabBarIcon: ({ color }) => <CalendarIcon color={color} />,
        }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  const [initialRoute, setInitialRoute] = useState(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // 초기 데이터 로드
    loadInitialData();
    // 알림 권한 요청
    NotificationService.requestPermissions();
    // 알람 스케줄링
    NotificationService.scheduleAlarms();
  }, []);

  const loadInitialData = async () => {
    try {
      const data = await StorageService.loadData();
      if (data.gender) {
        setInitialRoute('MainTabs');
      } else {
        setInitialRoute('AgeInput');
      }
    } catch (error) {
      console.error('데이터 로드 오류:', error);
      setInitialRoute('AgeInput');
    } finally {
      setIsReady(true);
    }
  };

  if (!isReady) {
    return null; // 또는 로딩 화면
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName={initialRoute}
          screenOptions={{
            headerShown: false,
          }}
        >
          <Stack.Screen name="AgeInput" component={AgeInputScreen} />
          <Stack.Screen name="MainTabs" component={MainTabs} />
          <Stack.Screen name="Settings" component={SettingsScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
