import React from 'react';
import { ScrollView, View, Text, Image, Switch, TouchableOpacity } from 'react-native';
import Icon from '../components/Icon';
import { commonStyles } from '../styles/common';
import { USER_NAME, USER_ID, UNIVERSITY_NAME, MAJOR, GPA, CREDITS } from '../constants';

interface ProfileScreenProps {
  theme: any;
  styles: any;
  isDarkMode: boolean;
  onToggleDarkMode: (value: boolean) => void;
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ theme, styles, isDarkMode, onToggleDarkMode }) => {
  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContainer}>
      <Text style={theme.pageHeader}>Digital Student Pass</Text>
      <Text style={theme.pageSub}>Official university credentials & quick ID scanner</Text>

      {/* Student ID Card */}
      <View style={commonStyles.idCard}>
        <View style={commonStyles.cardHeaderRow}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View style={commonStyles.idLogo}>
              <Text style={{ color: '#818cf8', fontWeight: '900', fontSize: 12 }}>DB</Text>
            </View>
            <View style={{ marginLeft: 8 }}>
              <Text style={commonStyles.uniTitle}>{UNIVERSITY_NAME}</Text>
              <Text style={commonStyles.uniSub}>STUDENT IDENTIFICATION CARD</Text>
            </View>
          </View>
          <Icon name="shield" size={18} color="#818cf8" />
        </View>

        <View style={commonStyles.idBody}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150' }}
            style={commonStyles.avatarImg}
          />
          <View style={{ marginLeft: 12 }}>
            <Text style={commonStyles.idName}>{USER_NAME}</Text>
            <Text style={commonStyles.idMajor}>{MAJOR}</Text>
            <Text style={commonStyles.idNumber}>ID: {USER_ID}</Text>
          </View>
        </View>

        <View style={commonStyles.idFooter}>
          <View style={commonStyles.qrCodeBox}>
            <Icon name="grid" size={14} color="#818cf8" />
            <Text style={commonStyles.qrText}>SCAN AT LIBRARY</Text>
          </View>
          <View style={commonStyles.validBadge}>
            <Text style={commonStyles.validText}>VALID 2026/2027</Text>
          </View>
        </View>
      </View>

      {/* Academic Stats */}
      <View style={commonStyles.statsGrid}>
        <View style={theme.statCard}>
          <Text style={theme.statLbl}>Cumulative GPA</Text>
          <Text style={theme.statVal}>{GPA}</Text>
          <Text style={{ color: '#10b981', fontSize: 10, fontWeight: '700' }}>Top 5% of Class</Text>
        </View>

        <View style={theme.statCard}>
          <Text style={theme.statLbl}>Credits Completed</Text>
          <Text style={theme.statVal}>{CREDITS}</Text>
          <Text style={{ color: '#818cf8', fontSize: 10, fontWeight: '700' }}>65% Progress</Text>
        </View>
      </View>

      {/* App Settings */}
      <View style={[theme.card, { marginTop: 16 }]}>
        <View style={commonStyles.settingRow}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Icon name={isDarkMode ? 'moon' : 'sun'} size={18} color="#818cf8" />
            <Text style={[theme.cardTitle, { marginLeft: 10 }]}>Dark Mode Appearance</Text>
          </View>
          <Switch value={isDarkMode} onValueChange={onToggleDarkMode} />
        </View>
      </View>
    </ScrollView>
  );
};

export default ProfileScreen;
