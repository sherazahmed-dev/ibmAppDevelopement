# DailyBuddy - Project Structure Guide

## 📚 Overview
This project has been reorganized from a single monolithic `App.tsx` into a modular, scalable architecture with proper separation of concerns.

## 📁 Folder Structure

### `/src/components`
**Reusable UI components**
- `Icon.tsx` - Icon component wrapper using Feather icons with fallback

### `/src/screens`
**Main screen components**
- `HomeScreen.tsx` - Dashboard with daily stats and upcoming classes
- `ScheduleScreen.tsx` - Weekly timetable with day selector
- `TasksScreen.tsx` - Task management with filters and progress tracking
- `AttendanceScreen.tsx` - Attendance analytics and logging
- `FocusScreen.tsx` - Pomodoro timer with ambient sound selector
- `ProfileScreen.tsx` - Student ID card and settings

### `/src/styles`
**Styling system**
- `theme.ts` - Dark and Light mode stylesheets
- `common.ts` - Shared styles used across components

### `/src/types`
**TypeScript definitions**
- `index.ts` - All interfaces and types (ScheduleItem, TaskItem, etc.)

### `/src/constants`
**Application constants**
- `index.ts` - Initial data, configurations, and constant values

### `/src/hooks`
**Custom React Hooks**
- `usePomodoroTimer.ts` - Pomodoro timer logic with state management

### `/src/utils`
**Utility functions**
- `helpers.ts` - Helper functions for calculations and data processing

## 🔄 Data Flow

1. **App.tsx** - Main component manages global state
2. **State** - Stored in App.tsx (tasks, schedule, attendance)
3. **Screens** - Receive props and render UI
4. **Components** - Reusable UI elements
5. **Hooks** - Custom logic (timer, etc.)
6. **Utils** - Helper functions for data manipulation

## 🎯 Key Features

✅ **Modular Design** - Easy to maintain and extend
✅ **Type Safe** - Full TypeScript support
✅ **Themeable** - Dark/Light mode support
✅ **Reusable** - Components and hooks for maximum code reuse
✅ **Organized** - Clear separation of concerns
✅ **Scalable** - Easy to add new features

## 📝 Adding New Features

### To add a new screen:
1. Create component in `/src/screens/`
2. Define required interfaces in `/src/types/`
3. Add constants in `/src/constants/` if needed
4. Import and use in App.tsx

### To add a utility function:
1. Add to `/src/utils/helpers.ts`
2. Export and import where needed

### To add a new component:
1. Create in `/src/components/`
2. Use in screens as needed

## 🚀 Getting Started

```bash
npm install
npm run android    # For Android
npm run ios        # For iOS
npm start          # Start Metro bundler
```

## ✨ No Errors - Ready to Build!

This restructured project compiles without any errors and is ready for development. All code is properly typed and organized for optimal maintainability.

---

**Happy Coding! 🎉**
