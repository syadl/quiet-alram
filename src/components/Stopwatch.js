import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import * as Haptics from 'expo-haptics';

export default function Stopwatch() {
  const [milliseconds, setMilliseconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState([]);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setMilliseconds((prev) => prev + 10);
      }, 10);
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
  }, [isRunning]);

  const start = () => {
    setIsRunning(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  const pause = () => {
    setIsRunning(false);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const reset = () => {
    setIsRunning(false);
    setMilliseconds(0);
    setLaps([]);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const lap = () => {
    const lapTime = milliseconds;
    setLaps([lapTime, ...laps]);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  const formatTime = (ms) => {
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    const millisec = Math.floor((ms % 1000) / 10);

    if (hours > 0) {
      return `${hours.toString().padStart(2, '0')}:${minutes
        .toString()
        .padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${millisec
        .toString()
        .padStart(2, '0')}`;
    }

    return `${minutes.toString().padStart(2, '0')}:${seconds
      .toString()
      .padStart(2, '0')}.${millisec.toString().padStart(2, '0')}`;
  };

  const getLapDifference = (index) => {
    if (index === laps.length - 1) {
      return laps[index];
    }
    return laps[index] - laps[index + 1];
  };

  const getFastestLap = () => {
    if (laps.length === 0) return null;
    let fastest = getLapDifference(0);
    for (let i = 1; i < laps.length; i++) {
      const lapTime = getLapDifference(i);
      if (lapTime < fastest) {
        fastest = lapTime;
      }
    }
    return fastest;
  };

  const getSlowestLap = () => {
    if (laps.length === 0) return null;
    let slowest = getLapDifference(0);
    for (let i = 1; i < laps.length; i++) {
      const lapTime = getLapDifference(i);
      if (lapTime > slowest) {
        slowest = lapTime;
      }
    }
    return slowest;
  };

  const fastestLap = getFastestLap();
  const slowestLap = getSlowestLap();

  return (
    <View style={styles.container}>
      <View style={styles.topSection}>
        <Text style={styles.timeDisplay}>{formatTime(milliseconds)}</Text>

        <View style={styles.buttonRow}>
          {!isRunning && milliseconds === 0 ? (
            <TouchableOpacity style={styles.startButton} onPress={start}>
              <Text style={styles.buttonText}>시작</Text>
            </TouchableOpacity>
          ) : (
            <>
              {isRunning ? (
                <>
                  <TouchableOpacity style={styles.lapButton} onPress={lap}>
                    <Text style={styles.buttonText}>랩</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.pauseButton} onPress={pause}>
                    <Text style={styles.buttonText}>일시정지</Text>
                  </TouchableOpacity>
                </>
              ) : (
                <>
                  <TouchableOpacity style={styles.resetButton} onPress={reset}>
                    <Text style={styles.buttonText}>리셋</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.resumeButton} onPress={start}>
                    <Text style={styles.buttonText}>재개</Text>
                  </TouchableOpacity>
                </>
              )}
            </>
          )}
        </View>
      </View>

      {laps.length > 0 && (
        <View style={styles.lapsSection}>
          <Text style={styles.lapsTitle}>랩 타임</Text>
          <ScrollView style={styles.lapsContainer}>
            {laps.map((lap, index) => {
              const lapTime = getLapDifference(index);
              const isFastest = laps.length > 1 && lapTime === fastestLap;
              const isSlowest = laps.length > 1 && lapTime === slowestLap;

              return (
                <View
                  key={index}
                  style={[
                    styles.lapItem,
                    isFastest && styles.fastestLap,
                    isSlowest && styles.slowestLap,
                  ]}
                >
                  <Text
                    style={[
                      styles.lapNumber,
                      isFastest && styles.fastestLapText,
                      isSlowest && styles.slowestLapText,
                    ]}
                  >
                    랩 {laps.length - index}
                  </Text>
                  <Text
                    style={[
                      styles.lapTime,
                      isFastest && styles.fastestLapText,
                      isSlowest && styles.slowestLapText,
                    ]}
                  >
                    {formatTime(lapTime)}
                  </Text>
                </View>
              );
            })}
          </ScrollView>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  topSection: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
    paddingHorizontal: 20,
  },
  timeDisplay: {
    fontSize: 64,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 60,
    letterSpacing: 2,
    fontVariant: ['tabular-nums'],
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
  lapButton: {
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
  lapsSection: {
    flex: 1,
    backgroundColor: '#252525',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingTop: 20,
  },
  lapsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 15,
    paddingHorizontal: 30,
  },
  lapsContainer: {
    flex: 1,
  },
  lapItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderBottomWidth: 1,
    borderBottomColor: '#333333',
  },
  lapNumber: {
    fontSize: 18,
    color: '#888888',
  },
  lapTime: {
    fontSize: 20,
    fontWeight: '600',
    color: '#ffffff',
    fontVariant: ['tabular-nums'],
  },
  fastestLap: {
    backgroundColor: '#1a3a1a',
  },
  slowestLap: {
    backgroundColor: '#3a1a1a',
  },
  fastestLapText: {
    color: '#4ade80',
  },
  slowestLapText: {
    color: '#f87171',
  },
});
