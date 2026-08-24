import { TaskItem, TaskFilterType, AttendanceItem } from '../types';

/**
 * Filter tasks based on the filter type
 */
export const filterTasks = (taskList: TaskItem[], filter: TaskFilterType): TaskItem[] => {
  return taskList.filter((t) => {
    if (filter === 'pending') return !t.completed;
    if (filter === 'completed') return t.completed;
    if (filter === 'high') return t.priority === 'high';
    return true;
  });
};

/**
 * Calculate task progress percentage
 */
export const calculateTaskProgress = (taskList: TaskItem[]): number => {
  const completedCount = taskList.filter((t) => t.completed).length;
  return taskList.length > 0 ? Math.round((completedCount / taskList.length) * 100) : 0;
};

/**
 * Calculate attendance percentage for a course
 */
export const calculateAttendancePercentage = (attended: number, total: number): number => {
  return total > 0 ? Math.round((attended / total) * 100) : 0;
};

/**
 * Calculate safe classes to skip based on attendance
 */
export const calculateSafeToSkip = (
  attended: number,
  total: number,
  target: number
): number => {
  return Math.max(
    0,
    Math.floor((attended - (target / 100) * total) / (target / 100))
  );
};

/**
 * Format time with leading zeros
 */
export const formatTime = (value: number): string => {
  return String(value).padStart(2, '0');
};

/**
 * Check if user meets attendance target
 */
export const meetsAttendanceTarget = (attended: number, total: number, target: number): boolean => {
  return calculateAttendancePercentage(attended, total) >= target;
};
