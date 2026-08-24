import React from 'react';
import { ScrollView, View, Text, TouchableOpacity } from 'react-native';
import Icon from '../components/Icon';
import { commonStyles } from '../styles/common';
import { AttendanceItem } from '../types';

interface AttendanceScreenProps {
  theme: any;
  styles: any;
  attendanceList: AttendanceItem[];
  onLogAttendance: (id: string, present: boolean) => void;
}

const AttendanceScreen: React.FC<AttendanceScreenProps> = ({ theme, styles, attendanceList, onLogAttendance }) => {
  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContainer}>
      <View style={commonStyles.sectionHeaderRow}>
        <View>
          <Text style={theme.pageHeader}>Attendance Analytics</Text>
          <Text style={theme.pageSub}>Monitor course requirements & safe skip limits</Text>
        </View>
      </View>

      {/* Attendance Summary */}
      <View style={[theme.card, commonStyles.attendanceSummaryCard]}>
        <View>
          <Text style={theme.cardSubtitle}>Overall Semester Average</Text>
          <Text style={theme.attendanceVal}>86.2%</Text>
          <Text style={commonStyles.safeText}>✨ You meet requirements in all courses!</Text>
        </View>
        <View style={commonStyles.circleGauge}>
          <Text style={commonStyles.circleGaugeText}>86%</Text>
        </View>
      </View>

      {/* Courses List */}
      {attendanceList.map((item) => {
        const percentage = Math.round((item.attended / item.total) * 100);
        const safeToSkip = Math.max(
          0,
          Math.floor((item.attended - (item.target / 100) * item.total) / (item.target / 100))
        );

        return (
          <View key={item.id} style={theme.card}>
            <View style={commonStyles.cardHeaderRow}>
              <View>
                <Text style={theme.codeText}>{item.code}</Text>
                <Text style={theme.cardTitle}>{item.name}</Text>
              </View>
              <Text style={theme.cardTitle}>{item.attended}/{item.total}</Text>
            </View>

            <View style={commonStyles.progressBarTrack}>
              <View
                style={[
                  commonStyles.progressBarFill,
                  { width: `${percentage}%`, backgroundColor: item.color },
                ]}
              />
            </View>

            <View style={[commonStyles.cardHeaderRow, { marginTop: 8 }]}>
              <Text style={theme.cardSubtitle}>Target: {item.target}%</Text>
              <Text style={{ fontSize: 11, fontWeight: '700', color: safeToSkip > 0 ? '#10b981' : '#ef4444' }}>
                {safeToSkip > 0 ? `🟢 Safe to skip ${safeToSkip} classes` : `🔴 Below safety threshold`}
              </Text>
            </View>

            {/* Attendance Action Buttons */}
            <View style={commonStyles.attendanceActions}>
              <TouchableOpacity
                style={[commonStyles.attBtn, { backgroundColor: '#10b98122' }]}
                onPress={() => onLogAttendance(item.id, true)}
              >
                <Icon name="plus-circle" size={14} color="#10b981" />
                <Text style={[commonStyles.attBtnText, { color: '#10b981' }]}>Mark Attended</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[commonStyles.attBtn, { backgroundColor: '#ef444422' }]}
                onPress={() => onLogAttendance(item.id, false)}
              >
                <Icon name="minus-circle" size={14} color="#ef4444" />
                <Text style={[commonStyles.attBtnText, { color: '#ef4444' }]}>Mark Absent</Text>
              </TouchableOpacity>
            </View>
          </View>
        );
      })}
    </ScrollView>
  );
};

export default AttendanceScreen;
