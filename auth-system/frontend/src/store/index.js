import { configureStore } from '@reduxjs/toolkit';
import attendanceReducer from '../features/attendance/store/attendanceSlice';
import feesReducer from '../features/fees/store/feesSlice';
import transportReducer from '../features/transport/store/transportSlice';
import academicReducer from '../features/academic/store/academicSlice';
import progressReducer from '../features/progress/store/progressSlice';
import healthReducer from '../features/health/store/healthSlice';
import studentReducer from '../features/student/store/studentSlice';

export const store = configureStore({
  reducer: {
    attendance: attendanceReducer,
    fees: feesReducer,
    transport: transportReducer,
    academic: academicReducer,
    progress: progressReducer,
    health: healthReducer,
    studentProfile: studentReducer,
  },
});
