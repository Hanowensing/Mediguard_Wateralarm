import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { StorageService } from '../services/StorageService';
import { COLORS } from '../utils/constants';

export default function AgeInputScreen({ navigation }) {
  const [step, setStep] = useState(1); // 1: 성별, 2: 목표량, 3: 1회 섭취량
  const [gender, setGender] = useState(''); // 'male' or 'female'
  const [targetAmount, setTargetAmount] = useState(0); // ml 단위
  const [cupSize, setCupSize] = useState(180); // ml 단위
  const [customCupSize, setCustomCupSize] = useState('');

  const handleGenderSelect = (selectedGender) => {
    setGender(selectedGender);
    setStep(2);
  };

  const handleTargetSelect = (amount) => {
    setTargetAmount(amount);
    setStep(3);
  };

  const handleCupSizeConfirm = async (useDefault) => {
    const finalCupSize = useDefault ? 180 : parseInt(customCupSize);
    
    if (!useDefault && (isNaN(finalCupSize) || finalCupSize <= 0 || finalCupSize > 1000)) {
      alert('올바른 용량을 입력해주세요 (1-1000ml)');
      return;
    }

    // 데이터 저장
    const data = await StorageService.loadData();
    data.gender = gender;
    data.targetAmount = targetAmount;
    data.cupSize = useDefault ? 180 : finalCupSize;
    await StorageService.saveData(data);

    // 메인 화면으로 이동
    navigation.replace('MainTabs');
  };

  // Step 1: 성별 선택
  if (step === 1) {
    return (
      <View style={styles.container}>
        <View style={styles.content}>
          <Text style={styles.title}>💧 물먹는 알람</Text>
          <Text style={styles.subtitle}>성별을 선택해주세요</Text>

          <TouchableOpacity
            style={styles.optionButton}
            onPress={() => handleGenderSelect('male')}
          >
            <Text style={styles.optionText}>👨 남자</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.optionButton}
            onPress={() => handleGenderSelect('female')}
          >
            <Text style={styles.optionText}>👩 여자</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // Step 2: 목표량 선택
  if (step === 2) {
    const targets = [
      { label: '500ml', value: 500 },
      { label: '1L', value: 1000 },
      { label: '2L', value: 2000 },
      { label: '3L', value: 3000 },
    ];

    return (
      <View style={styles.container}>
        <View style={styles.content}>
          <Text style={styles.title}>💧 물먹는 알람</Text>
          <Text style={styles.subtitle}>하루 목표량을 선택해주세요</Text>

          {targets.map((target) => (
            <TouchableOpacity
              key={target.value}
              style={styles.optionButton}
              onPress={() => handleTargetSelect(target.value)}
            >
              <Text style={styles.optionText}>{target.label}</Text>
            </TouchableOpacity>
          ))}

          <TouchableOpacity
            style={styles.backButton}
            onPress={() => setStep(1)}
          >
            <Text style={styles.backButtonText}>← 이전</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // Step 3: 1회 섭취량 설정
  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.content}>
        <Text style={styles.title}>💧 물먹는 알람</Text>
        <Text style={styles.subtitle}>1회 섭취 용량을 180ml(1컵 기준)로 설정할까요?</Text>

        <TouchableOpacity
          style={styles.optionButton}
          onPress={() => handleCupSizeConfirm(true)}
        >
          <Text style={styles.optionText}>예 (180ml)</Text>
        </TouchableOpacity>

        <View style={styles.customInputContainer}>
          <Text style={styles.customLabel}>아니요, 직접 입력</Text>
          <TextInput
            style={styles.input}
            placeholder="용량 입력 (ml)"
            placeholderTextColor={COLORS.textLight}
            value={customCupSize}
            onChangeText={setCustomCupSize}
            keyboardType="number-pad"
            maxLength={4}
          />
          <TouchableOpacity
            style={styles.confirmButton}
            onPress={() => handleCupSizeConfirm(false)}
          >
            <Text style={styles.buttonText}>확인</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => setStep(2)}
        >
          <Text style={styles.backButtonText}>← 이전</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  content: {
    width: '100%',
    maxWidth: 400,
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: '600',
    color: COLORS.primary,
    marginBottom: 40,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.textLight,
    marginBottom: 30,
    textAlign: 'center',
  },
  optionButton: {
    width: '100%',
    padding: 20,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  optionText: {
    color: COLORS.primary,
    fontSize: 18,
    fontWeight: '600',
  },
  customInputContainer: {
    width: '100%',
    marginTop: 10,
  },
  customLabel: {
    fontSize: 14,
    color: COLORS.textDark,
    marginBottom: 10,
    textAlign: 'center',
  },
  input: {
    width: '100%',
    padding: 16,
    fontSize: 18,
    borderWidth: 1,
    borderColor: '#e8e8e8',
    borderRadius: 12,
    backgroundColor: '#fafafa',
    color: COLORS.textDark,
    textAlign: 'center',
    marginBottom: 12,
  },
  confirmButton: {
    width: '100%',
    padding: 16,
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: '600',
  },
  backButton: {
    marginTop: 20,
    padding: 10,
  },
  backButtonText: {
    color: COLORS.textLight,
    fontSize: 14,
  },
});
