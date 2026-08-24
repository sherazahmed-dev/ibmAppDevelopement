import React from 'react';
import { ScrollView, View, Text, TouchableOpacity, Alert } from 'react-native';
import Icon from '../components/Icon';
import { commonStyles } from '../styles/common';
import { DAYS, DATES } from '../constants';
import { ScheduleItem } from '../types';

interface ScheduleScreenProps {
  theme: any;
  styles: any;
  scheduleList: ScheduleItem[];
  selectedDay: string;
  onSelectDay: (day: string) => void;
}

const ScheduleScreen: React.FC<ScheduleScreenProps> = ({
  theme,
  styles,
  scheduleList,
  selectedDay,
  onSelectDay,
}) => {
  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContainer}>
      <View style={commonStyles.sectionHeaderRow}>
        <View>
          <Text style={theme.pageHeader}>Weekly Timetable</Text>
          <Text style={theme.pageSub}>Organize and track your daily lectures & labs</Text>
        </View>
        <TouchableOpacity
          style={theme.primaryPillBtn}
          onPress={() => Alert.alert('Calendar Synced', 'Google Calendar successfully connected!')}
        >
          <Text style={theme.primaryPillBtnText}>Sync</Text>
        </TouchableOpacity>
      </View>

      {/* Horizontal Day Selector */}
      <View style={theme.dayPickerBox}>
        {DAYS.map((day, idx) => {
          const isSelected = selectedDay === day;
          return (
            <TouchableOpacity
              key={day}
              onPress={() => onSelectDay(day)}
              style={[commonStyles.dayItem, isSelected && commonStyles.dayItemSelected]}
            >
              <Text style={[commonStyles.dayLabel, isSelected && commonStyles.dayTextSelected]}>{day}</Text>
              <Text style={[commonStyles.dayNum, isSelected && commonStyles.dayTextSelected]}>{DATES[idx]}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Timeline Slots */}
      {scheduleList.map((slot) => (
        <View key={slot.id} style={[theme.card, { paddingLeft: 0, overflow: 'hidden' }]}>
          <View style={[commonStyles.cardLeftBar, { backgroundColor: slot.accentColor }]} />
          <View style={{ flex: 1, padding: 14 }}>
            <View style={commonStyles.cardHeaderRow}>
              <Text style={theme.codeText}>{slot.code}</Text>
              <View style={[commonStyles.typeBadge, { backgroundColor: slot.accentColor + '20' }]}>
                <Text style={{ color: slot.accentColor, fontSize: 11, fontWeight: '700' }}>{slot.type}</Text>
              </View>
            </View>

            <Text style={[theme.cardTitle, { marginTop: 4 }]}>{slot.title}</Text>

            <View style={commonStyles.slotDetailsRow}>
              <View style={commonStyles.detailItem}>
                <Icon name="clock" size={12} color="#9ca3af" />
                <Text style={theme.cardSubtitle}>{slot.time}</Text>
              </View>
              <View style={commonStyles.detailItem}>
                <Icon name="user" size={12} color="#9ca3af" />
                <Text style={theme.cardSubtitle}>{slot.instructor}</Text>
              </View>
            </View>

            <Text style={[theme.cardSubtitle, { marginTop: 6 }]}>📍 Location: {slot.room}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
};

export default ScheduleScreen;
