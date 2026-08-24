import React from 'react';
import { ScrollView, View, Text, TouchableOpacity } from 'react-native';
import Icon from '../components/Icon';
import { commonStyles } from '../styles/common';
import { TASK_FILTERS } from '../constants';
import { TaskItem, TaskFilterType } from '../types';

interface TasksScreenProps {
  theme: any;
  styles: any;
  taskList: TaskItem[];
  taskFilter: TaskFilterType;
  onFilterChange: (filter: TaskFilterType) => void;
  onToggleTask: (id: string) => void;
  onAddNewTask: () => void;
}

const TasksScreen: React.FC<TasksScreenProps> = ({
  theme,
  styles,
  taskList,
  taskFilter,
  onFilterChange,
  onToggleTask,
  onAddNewTask,
}) => {
  const filteredTasks = taskList.filter((t) => {
    if (taskFilter === 'pending') return !t.completed;
    if (taskFilter === 'completed') return t.completed;
    if (taskFilter === 'high') return t.priority === 'high';
    return true;
  });

  const completedCount = taskList.filter((t) => t.completed).length;
  const progressPercent = taskList.length > 0 ? Math.round((completedCount / taskList.length) * 100) : 0;

  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContainer}>
      <View style={commonStyles.sectionHeaderRow}>
        <View>
          <Text style={theme.pageHeader}>Assignments & Tasks</Text>
          <Text style={theme.pageSub}>Keep track of your academic deadlines</Text>
        </View>
        <TouchableOpacity style={commonStyles.addBtn} onPress={onAddNewTask}>
          <Icon name="plus" size={16} color="#fff" />
          <Text style={commonStyles.addBtnText}>New Task</Text>
        </TouchableOpacity>
      </View>

      {/* Task Progress Meter */}
      <View style={commonStyles.progressCard}>
        <View style={commonStyles.cardHeaderRow}>
          <Text style={commonStyles.progressTitle}>⚡ Weekly Task Progress</Text>
          <Text style={commonStyles.progressPercent}>{progressPercent}% Done</Text>
        </View>
        <View style={commonStyles.progressBarTrack}>
          <View style={[commonStyles.progressBarFill, { width: `${progressPercent}%` }]} />
        </View>
      </View>

      {/* Filters */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginVertical: 12 }}>
        {TASK_FILTERS.map((f) => (
          <TouchableOpacity
            key={f.id}
            onPress={() => onFilterChange(f.id as any)}
            style={[theme.filterChip, taskFilter === f.id && commonStyles.filterChipActive]}
          >
            <Text style={[theme.filterChipText, taskFilter === f.id && commonStyles.filterChipTextActive]}>
              {f.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Tasks List */}
      {filteredTasks.map((task) => (
        <TouchableOpacity
          key={task.id}
          onPress={() => onToggleTask(task.id)}
          style={[theme.card, task.completed && { opacity: 0.6 }]}
        >
          <View style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
            <TouchableOpacity onPress={() => onToggleTask(task.id)} style={{ marginRight: 12, marginTop: 2 }}>
              <Icon
                name={task.completed ? 'check-circle' : 'circle'}
                size={20}
                color={task.completed ? '#10b981' : '#9ca3af'}
              />
            </TouchableOpacity>

            <View style={{ flex: 1 }}>
              <Text style={[theme.cardTitle, task.completed && commonStyles.strikeThrough]}>{task.title}</Text>
              <View style={commonStyles.taskMetaRow}>
                <Text style={commonStyles.subjectBadge}>{task.subject}</Text>
                <Text style={theme.cardSubtitle}>Due {task.dueDate}</Text>
              </View>

              {task.subtasks.map((st, i) => (
                <View key={i} style={commonStyles.subtaskRow}>
                  <View style={commonStyles.bulletDot} />
                  <Text style={theme.cardSubtitle}>{st}</Text>
                </View>
              ))}
            </View>

            <View
              style={[
                commonStyles.priorityPill,
                {
                  backgroundColor:
                    task.priority === 'high'
                      ? '#ef444422'
                      : task.priority === 'medium'
                      ? '#f59e0b22'
                      : '#3b82f622',
                },
              ]}
            >
              <Text
                style={{
                  fontSize: 10,
                  fontWeight: '700',
                  color: task.priority === 'high' ? '#ef4444' : task.priority === 'medium' ? '#f59e0b' : '#3b82f6',
                }}
              >
                {task.priority.toUpperCase()}
              </Text>
            </View>
          </View>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

export default TasksScreen;
