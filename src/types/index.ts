// Schedule Types
export interface ScheduleItem {
  id: string;
  code: string;
  title: string;
  time: string;
  room: string;
  instructor: string;
  type: 'Lecture' | 'Lab' | 'Seminar';
  status: 'completed' | 'ongoing' | 'upcoming';
  accentColor: string;
}

// Task Types
export interface TaskItem {
  id: string;
  title: string;
  subject: string;
  dueDate: string;
  priority: 'high' | 'medium' | 'low';
  completed: boolean;
  subtasks: string[];
}

// Attendance Types
export interface AttendanceItem {
  id: string;
  code: string;
  name: string;
  attended: number;
  total: number;
  target: number;
  color: string;
}

// Tab Navigation Types
export type TabType = 'home' | 'schedule' | 'tasks' | 'attendance' | 'focus' | 'profile';

// Task Filter Types
export type TaskFilterType = 'all' | 'pending' | 'completed' | 'high';

// Timer Mode Types
export type TimerModeType = 'work' | 'shortBreak' | 'longBreak';

// Icon Component Props
export interface IconProps {
  name: string;
  size?: number;
  color?: string;
}
