import React, { useState } from 'react';
import {
  SafeAreaView,
  StatusBar,
  View,
  Image,
  TouchableOpacity,
  Modal,
  TextInput,
  Alert,
  StatusBarStyle,
  Text,
} from 'react-native';

import { darkStyles, lightStyles } from './src/styles/theme';
import { commonStyles } from './src/styles/common';
import Icon from './src/components/Icon';
import HomeScreen from './src/screens/HomeScreen';
import ScheduleScreen from './src/screens/ScheduleScreen';
import TasksScreen from './src/screens/TasksScreen';
import AttendanceScreen from './src/screens/AttendanceScreen';
import FocusScreen from './src/screens/FocusScreen';
import ProfileScreen from './src/screens/ProfileScreen';

import {
  INITIAL_SCHEDULE,
  INITIAL_TASKS,
  INITIAL_ATTENDANCE,
  TABS,
} from './src/constants';
import { TabType, TaskFilterType, ScheduleItem, TaskItem, AttendanceItem } from './src/types';
import { usePomodoroTimer } from './src/hooks/usePomodoroTimer';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  const [streakCount] = useState<number>(14);

  // Core Data States
  const [scheduleList] = useState<ScheduleItem[]>(INITIAL_SCHEDULE);
  const [taskList, setTaskList] = useState<TaskItem[]>(INITIAL_TASKS);
  const [attendanceList, setAttendanceList] = useState<AttendanceItem[]>(INITIAL_ATTENDANCE);
  const [selectedDay, setSelectedDay] = useState<string>('Mon');

  // Task Filter & Modal State
  const [taskFilter, setTaskFilter] = useState<TaskFilterType>('all');
  const [showAddTaskModal, setShowAddTaskModal] = useState<boolean>(false);
  const [newTaskTitle, setNewTaskTitle] = useState<string>('');
  const [newTaskSubject, setNewTaskSubject] = useState<string>('CS-401');
  const [newTaskPriority, setNewTaskPriority] = useState<'high' | 'medium' | 'low'>('medium');

  // Ambient Sound State
  const [ambientSound, setAmbientSound] = useState<string>('Library');

  // Pomodoro Timer Hook
  const {
    timerMinutes,
    timerSeconds,
    timerActive,
    timerMode,
    completedSessions,
    handleSetTimerMode,
    handleResetTimer,
    handleToggleTimer,
  } = usePomodoroTimer();

  // Task Handlers
  const toggleTask = (id: string) => {
    setTaskList((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const handleAddNewTask = () => {
    if (!newTaskTitle.trim()) {
      Alert.alert('Error', 'Please enter a task title');
      return;
    }
    const newTask: TaskItem = {
      id: 't_' + Date.now(),
      title: newTaskTitle,
      subject: newTaskSubject,
      dueDate: 'Today',
      priority: newTaskPriority,
      completed: false,
      subtasks: ['Initial task setup'],
    };
    setTaskList([newTask, ...taskList]);
    setNewTaskTitle('');
    setShowAddTaskModal(false);
  };

  // Attendance Handlers
  const logAttendance = (id: string, present: boolean) => {
    setAttendanceList((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          return {
            ...item,
            attended: present ? item.attended + 1 : item.attended,
            total: item.total + 1,
          };
        }
        return item;
      })
    );
  };

  // Theme Selection
  const theme = isDarkMode ? darkStyles : lightStyles;
  const statusBarStyle: StatusBarStyle = isDarkMode ? 'light-content' : 'dark-content';

  // Screen Rendering
  const renderScreen = () => {
    switch (activeTab) {
      case 'home':
        return (
          <HomeScreen
            theme={theme}
            styles={commonStyles}
            scheduleList={scheduleList}
            taskList={taskList}
            streakCount={streakCount}
            isDarkMode={isDarkMode}
            onViewSchedule={() => setActiveTab('schedule')}
          />
        );
      case 'schedule':
        return (
          <ScheduleScreen
            theme={theme}
            styles={commonStyles}
            scheduleList={scheduleList}
            selectedDay={selectedDay}
            onSelectDay={setSelectedDay}
          />
        );
      case 'tasks':
        return (
          <TasksScreen
            theme={theme}
            styles={commonStyles}
            taskList={taskList}
            taskFilter={taskFilter}
            onFilterChange={setTaskFilter}
            onToggleTask={toggleTask}
            onAddNewTask={() => setShowAddTaskModal(true)}
          />
        );
      case 'attendance':
        return (
          <AttendanceScreen
            theme={theme}
            styles={commonStyles}
            attendanceList={attendanceList}
            onLogAttendance={logAttendance}
          />
        );
      case 'focus':
        return (
          <FocusScreen
            theme={theme}
            styles={commonStyles}
            timerMinutes={timerMinutes}
            timerSeconds={timerSeconds}
            timerActive={timerActive}
            timerMode={timerMode}
            completedSessions={completedSessions}
            ambientSound={ambientSound}
            isDarkMode={isDarkMode}
            onSetTimerMode={handleSetTimerMode}
            onToggleTimer={handleToggleTimer}
            onResetTimer={handleResetTimer}
            onSetAmbientSound={setAmbientSound}
          />
        );
      case 'profile':
        return (
          <ProfileScreen
            theme={theme}
            styles={commonStyles}
            isDarkMode={isDarkMode}
            onToggleDarkMode={setIsDarkMode}
          />
        );
      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={theme.safeArea}>
      <StatusBar barStyle={statusBarStyle} />

      {/* Top Application Bar */}
      <View style={theme.topBar}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100' }}
            style={commonStyles.topAvatar}
          />
          <View style={{ marginLeft: 8 }}>
            <Text style={commonStyles.brandTitle}>DAILYBUDDY</Text>
            <Text style={theme.topBarUser}>Alex Rivera</Text>
          </View>
        </View>

        <TouchableOpacity
          style={theme.topBellBtn}
          onPress={() => Alert.alert('Notifications', 'You have no new announcements today.')}
        >
          <Icon name="bell" size={18} color={isDarkMode ? '#fff' : '#1f2937'} />
        </TouchableOpacity>
      </View>

      {/* Active Screen View */}
      <View style={{ flex: 1 }}>{renderScreen()}</View>

      {/* Bottom Navigation Bar */}
      <View style={theme.bottomNavBar}>
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <TouchableOpacity
              key={tab.id}
              onPress={() => setActiveTab(tab.id as TabType)}
              style={commonStyles.navTabBtn}
            >
              <Icon
                name={tab.icon}
                size={20}
                color={isActive ? '#6366f1' : isDarkMode ? '#64748b' : '#94a3b8'}
              />
              <Text
                style={[
                  commonStyles.navTabLabel,
                  { color: isActive ? '#6366f1' : isDarkMode ? '#64748b' : '#94a3b8' },
                ]}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Add Task Modal */}
      <Modal visible={showAddTaskModal} transparent animationType="slide">
        <View style={commonStyles.modalOverlay}>
          <View style={theme.modalContainer}>
            <View style={commonStyles.cardHeaderRow}>
              <Text style={theme.pageHeader}>New Assignment</Text>
              <TouchableOpacity onPress={() => setShowAddTaskModal(false)}>
                <Icon name="x" size={20} color={isDarkMode ? '#fff' : '#000'} />
              </TouchableOpacity>
            </View>

            <TextInput
              placeholder="Task Title (e.g. Finish Operating Systems Lab)"
              placeholderTextColor="#9ca3af"
              value={newTaskTitle}
              onChangeText={setNewTaskTitle}
              style={theme.input}
            />

            <View style={commonStyles.modalBtnRow}>
              <TouchableOpacity style={theme.cancelBtn} onPress={() => setShowAddTaskModal(false)}>
                <Text style={theme.cancelBtnText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity style={commonStyles.addBtn} onPress={handleAddNewTask}>
                <Text style={commonStyles.addBtnText}>Save Task</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
