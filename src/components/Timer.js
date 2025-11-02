import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Vibration,
} from 'react-native';
import * as Haptics from 'expo-haptics';

export default function Timer() {
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(10);
  const [totalSeconds, setTotalSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isAlarming, setIsAlarming] = useState(false);
  const intervalRef = useRef(null);
  const flashAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (isRunning && totalSeconds > 0) {
      intervalRef.current = setInterval(() => {
        setTotalSeconds((prev) => {
          if (prev <= 1) {
            handleTimerEnd();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, totalSeconds]);

  const handleTimerEnd = () => {
    setIsRunning(false);
    setIsAlarming(true);
    triggerAlarm();
  };

  const triggerAlarm = () => {
    // 진동 패턴: [대기, 진동, 대기, 진동, ...]
    const vibrationPattern = [0, 500, 200, 500, 200, 500, 200, 500];
    Vibration.vibrate(vibrationPattern, true);

    // 햅틱 피드백
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    // 화면 깜빡임 애니메이션
    Animated.loop(
      Animated.sequence([
        Animated.timing(flashAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: false,
        }),
        Animated.timing(flashAnim, {
          toValue: 0,
          duration: 500,
          useNativeDriver: false,
        }),
      ])
    ).start();
  };

  const stopAlarm = () => {
    setIsAlarming(false);
    Vibration.cancel();
    flashAnim.setValue(0);
    reset();
  };

  const start = () => {
    const total = hours * 3600 + minutes * 60 + seconds;
    if (total > 0) {
      setTotalSeconds(total);
      setIsRunning(true);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
  };

  const pause = () => {
    setIsRunning(false);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const resume = () => {
    if (totalSeconds > 0) {
      setIsRunning(true);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
  };

  const reset = () => {
    setIsRunning(false);
    setTotalSeconds(0);
    setHours(0);
    setMinutes(0);
    setSeconds(10);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const formatTime = (totalSec) => {
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const incrementValue = (setter, max, current) => {
    setter((current + 1) % (max + 1));
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const decrementValue = (setter, max, current) => {
    setter(current === 0 ? max : current - 1);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const backgroundColor = flashAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['#1a1a1a', '#ff6b6b'],
  });

  if (isAlarming) {
    return (
      <Animated.View style={[styles.container, { backgroundColor }]}>
        <Text style={styles.alarmText}>타이머 종료!</Text>
        <TouchableOpacity style={styles.stopButton} onPress={stopAlarm}>
          <Text style={styles.stopButtonText}>중지</Text>
        </TouchableOpacity>
      </Animated.View>
    );
  }

  return (
    <View style={styles.container}>
      {totalSeconds === 0 && !isRunning ? (
        <View style={styles.setupContainer}>
          <Text style={styles.title}>타이머 설정</Text>

          <View style={styles.pickerContainer}>
            <View style={styles.pickerColumn}>
              <TouchableOpacity
                style={styles.pickerButton}
                onPress={() => incrementValue(setHours, 23, hours)}
              >
                <Text style={styles.pickerButtonText}>▲</Text>
              </TouchableOpacity>
              <Text style={styles.pickerValue}>{hours.toString().padStart(2, '0')}</Text>
              <TouchableOpacity
                style={styles.pickerButton}
                onPress={() => decrementValue(setHours, 23, hours)}
              >
                <Text style={styles.pickerButtonText}>▼</Text>
              </TouchableOpacity>
              <Text style={styles.pickerLabel}>시간</Text>
            </View>

            <Text style={styles.colon}>:</Text>

            <View style={styles.pickerColumn}>
              <TouchableOpacity
                style={styles.pickerButton}
                onPress={() => incrementValue(setMinutes, 59, minutes)}
              >
                <Text style={styles.pickerButtonText}>▲</Text>
              </TouchableOpacity>
              <Text style={styles.pickerValue}>{minutes.toString().padStart(2, '0')}</Text>
              <TouchableOpacity
                style={styles.pickerButton}
                onPress={() => decrementValue(setMinutes, 59, minutes)}
              >
                <Text style={styles.pickerButtonText}>▼</Text>
              </TouchableOpacity>
              <Text style={styles.pickerLabel}>분</Text>
            </View>

            <Text style={styles.colon}>:</Text>

            <View style={styles.pickerColumn}>
              <TouchableOpacity
                style={styles.pickerButton}
                onPress={() => incrementValue(setSeconds, 59, seconds)}
              >
                <Text style={styles.pickerButtonText}>▲</Text>
              </TouchableOpacity>
              <Text style={styles.pickerValue}>{seconds.toString().padStart(2, '0')}</Text>
              <TouchableOpacity
                style={styles.pickerButton}
                onPress={() => decrementValue(setSeconds, 59, seconds)}
              >
                <Text style={styles.pickerButtonText}>▼</Text>
              </TouchableOpacity>
              <Text style={styles.pickerLabel}>초</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.startButton} onPress={start}>
            <Text style={styles.buttonText}>시작</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.runningContainer}>
          <Text style={styles.timeDisplay}>{formatTime(totalSeconds)}</Text>

          <View style={styles.buttonRow}>
            {isRunning ? (
              <TouchableOpacity style={styles.pauseButton} onPress={pause}>
                <Text style={styles.buttonText}>일시정지</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity style={styles.resumeButton} onPress={resume}>
                <Text style={styles.buttonText}>재개</Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity style={styles.resetButton} onPress={reset}>
              <Text style={styles.buttonText}>리셋</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  setupContainer: {
    alignItems: 'center',
    width: '100%',
  },
  runningContainer: {
    alignItems: 'center',
    width: '100%',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 40,
  },
  pickerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 60,
  },
  pickerColumn: {
    alignItems: 'center',
  },
  pickerButton: {
    padding: 15,
    marginVertical: 5,
  },
  pickerButtonText: {
    fontSize: 32,
    color: '#4a9eff',
    fontWeight: 'bold',
  },
  pickerValue: {
    fontSize: 56,
    fontWeight: 'bold',
    color: '#ffffff',
    marginVertical: 10,
    minWidth: 80,
    textAlign: 'center',
  },
  pickerLabel: {
    fontSize: 16,
    color: '#888888',
    marginTop: 10,
  },
  colon: {
    fontSize: 56,
    fontWeight: 'bold',
    color: '#ffffff',
    marginHorizontal: 10,
  },
  timeDisplay: {
    fontSize: 72,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 60,
    letterSpacing: 4,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 15,
  },
  startButton: {
    backgroundColor: '#4a9eff',
    paddingVertical: 20,
    paddingHorizontal: 60,
    borderRadius: 50,
    minWidth: 200,
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#4a9eff',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  pauseButton: {
    backgroundColor: '#ffa500',
    paddingVertical: 20,
    paddingHorizontal: 40,
    borderRadius: 50,
    minWidth: 150,
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#ffa500',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  resumeButton: {
    backgroundColor: '#4a9eff',
    paddingVertical: 20,
    paddingHorizontal: 40,
    borderRadius: 50,
    minWidth: 150,
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#4a9eff',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  resetButton: {
    backgroundColor: '#666666',
    paddingVertical: 20,
    paddingHorizontal: 40,
    borderRadius: 50,
    minWidth: 150,
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#666666',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  alarmText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 40,
    textAlign: 'center',
  },
  stopButton: {
    backgroundColor: '#ffffff',
    paddingVertical: 20,
    paddingHorizontal: 60,
    borderRadius: 50,
    minWidth: 200,
    alignItems: 'center',
    elevation: 5,
  },
  stopButtonText: {
    color: '#1a1a1a',
    fontSize: 24,
    fontWeight: 'bold',
  },
});
