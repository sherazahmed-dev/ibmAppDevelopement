import React from 'react';
import { ScrollView, View, Text, TouchableOpacity } from 'react-native';
import Icon from '../components/Icon';
import { commonStyles } from '../styles/common';
import { TIMER_MODES, AMBIENT_SOUNDS } from '../constants';
import { TimerModeType } from '../types';

interface FocusScreenProps {
  theme: any;
  styles: any;
  timerMinutes: number;
  timerSeconds: number;
  timerActive: boolean;
  timerMode: TimerModeType;
  completedSessions: number;
  ambientSound: string;
  isDarkMode: boolean;
  onSetTimerMode: (mode: TimerModeType, duration: number) => void;
  onToggleTimer: () => void;
  onResetTimer: () => void;
  onSetAmbientSound: (sound: string) => void;
}

const FocusScreen: React.FC<FocusScreenProps> = ({
  theme,
  styles,
  timerMinutes,
  timerSeconds,
  timerActive,
  timerMode,
  completedSessions,
  ambientSound,
  isDarkMode,
  onSetTimerMode,
  onToggleTimer,
  onResetTimer,
  onSetAmbientSound,
}) => {
  const formattedMinutes = String(timerMinutes).padStart(2, '0');
  const formattedSeconds = String(timerSeconds).padStart(2, '0');

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={[styles.scrollContainer, { alignItems: 'center' }]}
    >
      <Text style={theme.pageHeader}>Pomodoro Focus Zone</Text>
      <Text style={theme.pageSub}>Minimize distractions and boost study productivity</Text>

      {/* Mode Selector */}
      <View style={theme.timerModeBox}>
        {TIMER_MODES.map((m) => (
          <TouchableOpacity
            key={m.id}
            onPress={() => {
              onSetTimerMode(m.id as any, m.duration);
            }}
            style={[commonStyles.timerModeBtn, timerMode === m.id && commonStyles.timerModeBtnActive]}
          >
            <Text style={[commonStyles.timerModeText, timerMode === m.id && commonStyles.timerModeTextActive]}>
              {m.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Large Timer Display */}
      <View style={theme.timerCircleContainer}>
        <Text style={theme.timerDisplay}>
          {formattedMinutes}:{formattedSeconds}
        </Text>
        <Text style={commonStyles.timerSubText}>
          {timerMode === 'work' ? '🧠 Deep Focus Mode' : '☕ Rest Break'}
        </Text>
      </View>

      {/* Controls */}
      <View style={commonStyles.timerControlsRow}>
        <TouchableOpacity
          style={[commonStyles.playBtn, { backgroundColor: timerActive ? '#f59e0b' : '#4f46e5' }]}
          onPress={onToggleTimer}
        >
          <Icon name={timerActive ? 'pause' : 'play'} size={24} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity style={theme.resetBtn} onPress={onResetTimer}>
          <Icon name="rotate-ccw" size={18} color={isDarkMode ? '#fff' : '#1f2937'} />
        </TouchableOpacity>
      </View>

      {/* Ambient Noise Selector */}
      <View style={[theme.card, { width: '100%', marginTop: 24 }]}>
        <Text style={theme.cardTitle}>🎧 Ambient Noise Companion</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 10 }}>
          {AMBIENT_SOUNDS.map((sound) => (
            <TouchableOpacity
              key={sound}
              onPress={() => onSetAmbientSound(sound)}
              style={[theme.filterChip, ambientSound === sound && commonStyles.filterChipActive]}
            >
              <Text style={[theme.filterChipText, ambientSound === sound && commonStyles.filterChipTextActive]}>
                {sound}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={[theme.card, commonStyles.sessionGoalCard]}>
        <Text style={{ color: '#818cf8', fontWeight: '700', fontSize: 12 }}>Daily Goal</Text>
        <Text style={theme.cardTitle}>{completedSessions} / 5 Focus Sessions Done</Text>
      </View>
    </ScrollView>
  );
};

export default FocusScreen;
