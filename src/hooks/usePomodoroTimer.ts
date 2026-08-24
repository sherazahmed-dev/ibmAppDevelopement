import { useState, useEffect } from 'react';
import { Alert } from 'react-native';
import { TimerModeType } from '../types';

interface useTimerReturn {
  timerMinutes: number;
  timerSeconds: number;
  timerActive: boolean;
  timerMode: TimerModeType;
  completedSessions: number;
  setTimerActive: (active: boolean) => void;
  setTimerMinutes: (minutes: number) => void;
  setTimerSeconds: (seconds: number) => void;
  setTimerMode: (mode: TimerModeType) => void;
  setCompletedSessions: (sessions: number) => void;
  handleSetTimerMode: (mode: TimerModeType, duration: number) => void;
  handleResetTimer: () => void;
  handleToggleTimer: () => void;
}

export const usePomodoroTimer = (): useTimerReturn => {
  const [timerMinutes, setTimerMinutes] = useState<number>(25);
  const [timerSeconds, setTimerSeconds] = useState<number>(0);
  const [timerActive, setTimerActive] = useState<boolean>(false);
  const [timerMode, setTimerMode] = useState<TimerModeType>('work');
  const [completedSessions, setCompletedSessions] = useState<number>(3);

  useEffect(() => {
    let interval: any = null;
    if (timerActive) {
      interval = setInterval(() => {
        if (timerSeconds > 0) {
          setTimerSeconds(timerSeconds - 1);
        } else if (timerMinutes > 0) {
          setTimerMinutes(timerMinutes - 1);
          setTimerSeconds(59);
        } else {
          setTimerActive(false);
          if (timerMode === 'work') {
            setCompletedSessions((prev) => prev + 1);
            Alert.alert('Session Complete! 🎉', 'Great job! Time to take a 5-minute break.');
            setTimerMode('shortBreak');
            setTimerMinutes(5);
          } else {
            Alert.alert('Break Over 🔔', 'Ready to jump back into focus mode?');
            setTimerMode('work');
            setTimerMinutes(25);
          }
        }
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [timerActive, timerMinutes, timerSeconds, timerMode]);

  const handleSetTimerMode = (mode: TimerModeType, duration: number) => {
    setTimerActive(false);
    setTimerMode(mode);
    setTimerMinutes(duration);
    setTimerSeconds(0);
  };

  const handleResetTimer = () => {
    setTimerActive(false);
    setTimerMinutes(timerMode === 'work' ? 25 : timerMode === 'shortBreak' ? 5 : 15);
    setTimerSeconds(0);
  };

  const handleToggleTimer = () => {
    setTimerActive(!timerActive);
  };

  return {
    timerMinutes,
    timerSeconds,
    timerActive,
    timerMode,
    completedSessions,
    setTimerActive,
    setTimerMinutes,
    setTimerSeconds,
    setTimerMode,
    setCompletedSessions,
    handleSetTimerMode,
    handleResetTimer,
    handleToggleTimer,
  };
};
