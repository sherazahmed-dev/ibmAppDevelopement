import { ScheduleItem, TaskItem, AttendanceItem } from '../types';

export const INITIAL_SCHEDULE: ScheduleItem[] = [
  {
    id: '1',
    code: 'CS-401',
    title: 'Advanced Operating Systems',
    time: '09:00 AM - 10:30 AM',
    room: 'Lab 304 - Tech Block',
    instructor: 'Dr. Sarah Jenkins',
    type: 'Lecture',
    status: 'completed',
    accentColor: '#3b82f6',
  },
  {
    id: '2',
    code: 'CS-405',
    title: 'Database Architecture & Design',
    time: '11:00 AM - 12:30 PM',
    room: 'Hall B - Main Building',
    instructor: 'Prof. Robert Miller',
    type: 'Lab',
    status: 'ongoing',
    accentColor: '#10b981',
  },
  {
    id: '3',
    code: 'MATH-302',
    title: 'Discrete Mathematics II',
    time: '02:00 PM - 03:30 PM',
    room: 'Room 108 - Science Wing',
    instructor: 'Dr. Alan Vance',
    type: 'Lecture',
    status: 'upcoming',
    accentColor: '#8b5cf6',
  },
  {
    id: '4',
    code: 'ENG-201',
    title: 'Technical Report Writing',
    time: '04:00 PM - 05:15 PM',
    room: 'Auditorium A',
    instructor: 'Ms. Emily Davis',
    type: 'Seminar',
    status: 'upcoming',
    accentColor: '#f59e0b',
  },
];

export const INITIAL_TASKS: TaskItem[] = [
  {
    id: 't1',
    title: 'Submit OS Kernel Simulation Lab 3',
    subject: 'CS-401',
    dueDate: 'Today, 11:59 PM',
    priority: 'high',
    completed: false,
    subtasks: ['Write C kernel code', 'Run CPU benchmarks', 'Export PDF report'],
  },
  {
    id: 't2',
    title: 'Read Chapter 4: Relational Algebra',
    subject: 'CS-405',
    dueDate: 'Tomorrow',
    priority: 'medium',
    completed: true,
    subtasks: ['Take summary notes', 'Solve practice query set'],
  },
  {
    id: 't3',
    title: 'Discrete Math Problem Set 5',
    subject: 'MATH-302',
    dueDate: 'Aug 27, 2026',
    priority: 'high',
    completed: false,
    subtasks: ['Mathematical proofs section', 'Graph theory exercises'],
  },
  {
    id: 't4',
    title: 'Prepare Slide Deck for Presentation',
    subject: 'ENG-201',
    dueDate: 'Aug 29, 2026',
    priority: 'low',
    completed: false,
    subtasks: ['Outline 10 slides', 'Add architecture diagram'],
  },
];

export const INITIAL_ATTENDANCE: AttendanceItem[] = [
  {
    id: 'a1',
    code: 'CS-401',
    name: 'Advanced Operating Systems',
    attended: 22,
    total: 24,
    target: 75,
    color: '#3b82f6',
  },
  {
    id: 'a2',
    code: 'CS-405',
    name: 'Database Architecture',
    attended: 16,
    total: 20,
    target: 80,
    color: '#10b981',
  },
  {
    id: 'a3',
    code: 'MATH-302',
    name: 'Discrete Mathematics II',
    attended: 18,
    total: 22,
    target: 75,
    color: '#8b5cf6',
  },
  {
    id: 'a4',
    code: 'ENG-201',
    name: 'Technical Report Writing',
    attended: 14,
    total: 15,
    target: 70,
    color: '#f59e0b',
  },
];

export const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
export const DATES = [24, 25, 26, 27, 28, 29];

export const AMBIENT_SOUNDS = ['Library', 'Rain Sounds', 'Lo-Fi Beats', 'Café Ambience'];

export const TIMER_MODES = [
  { id: 'work', label: 'Work (25m)', duration: 25 },
  { id: 'shortBreak', label: 'Rest (5m)', duration: 5 },
  { id: 'longBreak', label: 'Long Break (15m)', duration: 15 },
];

export const TABS = [
  { id: 'home', label: 'Today', icon: 'book-open' },
  { id: 'schedule', label: 'Schedule', icon: 'calendar' },
  { id: 'tasks', label: 'Tasks', icon: 'check-square' },
  { id: 'attendance', label: 'Attendance', icon: 'bar-chart-2' },
  { id: 'focus', label: 'Focus', icon: 'clock' },
  { id: 'profile', label: 'ID Card', icon: 'user' },
];

export const TASK_FILTERS = [
  { id: 'all', label: 'All Tasks' },
  { id: 'pending', label: 'To-Do' },
  { id: 'completed', label: 'Completed' },
  { id: 'high', label: '🔥 High Priority' },
];

export const USER_NAME = 'Alex Rivera';
export const USER_ID = '2024-CS-9842';
export const UNIVERSITY_NAME = 'STANFORD UNIVERSITY';
export const MAJOR = 'B.S. Computer Science';
export const GPA = '3.84';
export const CREDITS = '78/120';
