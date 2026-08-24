import React from 'react';
import { ScrollView, View, Text, TouchableOpacity } from 'react-native';
import Icon from '../components/Icon';
import { commonStyles } from '../styles/common';
import { ScheduleItem } from '../types';

interface HomeScreenProps {
  theme: any;
  styles: any;
  scheduleList: ScheduleItem[];
  taskList: any[];
  streakCount: number;
  isDarkMode: boolean;
  onViewSchedule: () => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({
  theme,
  styles,
  scheduleList,
  taskList,
  streakCount,
  isDarkMode,
  onViewSchedule,
}) => {
  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContainer}>
      {/* Top Banner Greeting */}
      <View style={theme.heroBanner}>
        <View style={{ flex: 1 }}>
          <View style={commonStyles.badgeRow}>
            <View style={commonStyles.semBadge}>
              <Icon name="sparkles" size={12} color="#fde047" />
              <Text style={commonStyles.semBadgeText}>CS Major • Sem 6</Text>
            </View>
          </View>
          <Text style={commonStyles.greetingTitle}>Good morning, Alex 👋</Text>
          <Text style={commonStyles.greetingSub}>You have 4 classes and 2 high-priority tasks today.</Text>
        </View>

        <View style={commonStyles.streakBadge}>
          <Icon name="zap" size={14} color="#f59e0b" />
          <Text style={commonStyles.streakText}>{streakCount} Day Streak!</Text>
        </View>
      </View>

      {/* Up Next Card */}
      <View style={[theme.card, { marginTop: 16 }]}>
        <View style={commonStyles.cardHeaderRow}>
          <View style={commonStyles.liveIndicatorRow}>
            <View style={commonStyles.greenDot} />
            <Text style={commonStyles.liveLabel}>CURRENT / NEXT LECTURE</Text>
          </View>
          <View style={commonStyles.timeTag}>
            <Text style={commonStyles.timeTagText}>Starts in 15 mins</Text>
          </View>
        </View>

        <View style={commonStyles.upNextBody}>
          <View style={{ flex: 1 }}>
            <View style={commonStyles.codePill}>
              <Text style={commonStyles.codePillText}>CS-405</Text>
            </View>
            <Text style={theme.cardTitle}>Database Architecture & Design</Text>
            <Text style={theme.cardSubtitle}>📍 Hall B - Main Building  •  👨‍🏫 Prof. Miller</Text>
          </View>

          <TouchableOpacity style={theme.iconBtn} onPress={onViewSchedule}>
            <Icon name="chevron-right" size={20} color={isDarkMode ? '#818cf8' : '#4f46e5'} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Quick Daily Stats Grid */}
      <View style={commonStyles.statsGrid}>
        <View style={theme.statCard}>
          <View style={[commonStyles.statIconBox, { backgroundColor: 'rgba(59, 130, 246, 0.15)' }]}>
            <Icon name="book-open" size={18} color="#3b82f6" />
          </View>
          <Text style={theme.statVal}>4</Text>
          <Text style={theme.statLbl}>Classes Today</Text>
        </View>

        <View style={theme.statCard}>
          <View style={[commonStyles.statIconBox, { backgroundColor: 'rgba(139, 92, 246, 0.15)' }]}>
            <Icon name="check-square" size={18} color="#8b5cf6" />
          </View>
          <Text style={theme.statVal}>{taskList.filter((t) => !t.completed).length}</Text>
          <Text style={theme.statLbl}>Pending Tasks</Text>
        </View>

        <View style={theme.statCard}>
          <View style={[commonStyles.statIconBox, { backgroundColor: 'rgba(16, 185, 129, 0.15)' }]}>
            <Icon name="bar-chart-2" size={18} color="#10b981" />
          </View>
          <Text style={theme.statVal}>86%</Text>
          <Text style={theme.statLbl}>Avg Attendance</Text>
        </View>
      </View>

      {/* Today's Timeline Preview */}
      <View style={commonStyles.sectionHeaderRow}>
        <Text style={theme.sectionTitle}>Today's Timeline</Text>
        <TouchableOpacity onPress={onViewSchedule}>
          <Text style={commonStyles.linkText}>See Full Week</Text>
        </TouchableOpacity>
      </View>

      {scheduleList.slice(0, 3).map((item) => (
        <View key={item.id} style={[theme.card, commonStyles.timelineCard]}>
          <View style={[commonStyles.accentBar, { backgroundColor: item.accentColor }]} />
          <View style={{ flex: 1, paddingLeft: 12 }}>
            <View style={commonStyles.cardHeaderRow}>
              <Text style={theme.codeText}>{item.code}</Text>
              <View style={[commonStyles.typeBadge, { backgroundColor: item.accentColor + '22' }]}>
                <Text style={{ color: item.accentColor, fontSize: 10, fontWeight: '700' }}>{item.type}</Text>
              </View>
            </View>
            <Text style={theme.cardTitle}>{item.title}</Text>
            <Text style={theme.cardSubtitle}>⏱️ {item.time}  •  📍 {item.room}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
};

export default HomeScreen;
