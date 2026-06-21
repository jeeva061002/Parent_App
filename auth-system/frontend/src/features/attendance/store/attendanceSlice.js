import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import attendanceService from '../services/attendanceService';

export const fetchTodayAttendance = createAsyncThunk(
  'attendance/fetchToday',
  async (studentId, { rejectWithValue }) => {
    try {
      return await attendanceService.getTodayAttendance(studentId);
    } catch (error) {
      return rejectWithValue(error.response?.data?.detail || 'Failed to fetch today\'s attendance');
    }
  }
);

export const fetchMonthlyStats = createAsyncThunk(
  'attendance/fetchMonthly',
  async (studentId, { rejectWithValue }) => {
    try {
      return await attendanceService.getMonthlyStats(studentId);
    } catch (error) {
      return rejectWithValue(error.response?.data?.detail || 'Failed to fetch monthly stats');
    }
  }
);

export const fetchSubjectwiseStats = createAsyncThunk(
  'attendance/fetchSubjectwise',
  async (studentId, { rejectWithValue }) => {
    try {
      return await attendanceService.getSubjectwiseStats(studentId);
    } catch (error) {
      return rejectWithValue(error.response?.data?.detail || 'Failed to fetch subjectwise stats');
    }
  }
);

export const fetchLeaveHistory = createAsyncThunk(
  'attendance/fetchLeaveHistory',
  async (studentId, { rejectWithValue }) => {
    try {
      return await attendanceService.getLeaveHistory(studentId);
    } catch (error) {
      return rejectWithValue(error.response?.data?.detail || 'Failed to fetch leave history');
    }
  }
);

export const fetchLateHistory = createAsyncThunk(
  'attendance/fetchLateHistory',
  async (studentId, { rejectWithValue }) => {
    try {
      return await attendanceService.getLateHistory(studentId);
    } catch (error) {
      return rejectWithValue(error.response?.data?.detail || 'Failed to fetch late history');
    }
  }
);

export const applyLeave = createAsyncThunk(
  'attendance/applyLeave',
  async ({ studentId, fromDate, toDate, reason, attachmentUrl }, { rejectWithValue, dispatch }) => {
    try {
      const data = await attendanceService.applyLeave(studentId, fromDate, toDate, reason, attachmentUrl);
      dispatch(fetchLeaveHistory(studentId));
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.detail || 'Failed to apply for leave');
    }
  }
);

export const fetchNotifications = createAsyncThunk(
  'attendance/fetchNotifications',
  async (_, { rejectWithValue }) => {
    try {
      return await attendanceService.getNotifications();
    } catch (error) {
      return rejectWithValue(error.response?.data?.detail || 'Failed to fetch notifications');
    }
  }
);

const initialState = {
  todayAttendance: null,
  monthlyStats: {
    percentage: 100,
    total_days: 0,
    present_days: 0,
    absent_days: 0,
    leave_days: 0,
    late_days: 0,
  },
  subjectwiseStats: [],
  leaveHistory: [],
  lateHistory: [],
  notifications: [],
  loading: {
    today: false,
    monthly: false,
    subjectwise: false,
    leave: false,
    late: false,
    notifications: false,
  },
  error: null,
};

const attendanceSlice = createSlice({
  name: 'attendance',
  initialState,
  reducers: {
    clearAttendanceState: (state) => {
      state.todayAttendance = null;
      state.monthlyStats = initialState.monthlyStats;
      state.subjectwiseStats = [];
      state.leaveHistory = [];
      state.lateHistory = [];
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Today
      .addCase(fetchTodayAttendance.pending, (state) => {
        state.loading.today = true;
      })
      .addCase(fetchTodayAttendance.fulfilled, (state, action) => {
        state.loading.today = false;
        state.todayAttendance = action.payload;
      })
      .addCase(fetchTodayAttendance.rejected, (state, action) => {
        state.loading.today = false;
        state.error = action.payload;
      })
      // Monthly
      .addCase(fetchMonthlyStats.pending, (state) => {
        state.loading.monthly = true;
      })
      .addCase(fetchMonthlyStats.fulfilled, (state, action) => {
        state.loading.monthly = false;
        state.monthlyStats = action.payload;
      })
      .addCase(fetchMonthlyStats.rejected, (state, action) => {
        state.loading.monthly = false;
        state.error = action.payload;
      })
      // Subjectwise
      .addCase(fetchSubjectwiseStats.pending, (state) => {
        state.loading.subjectwise = true;
      })
      .addCase(fetchSubjectwiseStats.fulfilled, (state, action) => {
        state.loading.subjectwise = false;
        state.subjectwiseStats = action.payload.subjects || [];
      })
      .addCase(fetchSubjectwiseStats.rejected, (state, action) => {
        state.loading.subjectwise = false;
        state.error = action.payload;
      })
      // Leave
      .addCase(fetchLeaveHistory.pending, (state) => {
        state.loading.leave = true;
      })
      .addCase(fetchLeaveHistory.fulfilled, (state, action) => {
        state.loading.leave = false;
        state.leaveHistory = action.payload;
      })
      .addCase(fetchLeaveHistory.rejected, (state, action) => {
        state.loading.leave = false;
        state.error = action.payload;
      })
      // Late
      .addCase(fetchLateHistory.pending, (state) => {
        state.loading.late = true;
      })
      .addCase(fetchLateHistory.fulfilled, (state, action) => {
        state.loading.late = false;
        state.lateHistory = action.payload;
      })
      .addCase(fetchLateHistory.rejected, (state, action) => {
        state.loading.late = false;
        state.error = action.payload;
      })
      // Apply Leave
      .addCase(applyLeave.pending, (state) => {
        state.loading.apply = true;
      })
      .addCase(applyLeave.fulfilled, (state, action) => {
        state.loading.apply = false;
      })
      .addCase(applyLeave.rejected, (state, action) => {
        state.loading.apply = false;
        state.error = action.payload;
      })
      // Notifications
      .addCase(fetchNotifications.pending, (state) => {
        state.loading.notifications = true;
      })
      .addCase(fetchNotifications.fulfilled, (state, action) => {
        state.loading.notifications = false;
        state.notifications = action.payload;
      })
      .addCase(fetchNotifications.rejected, (state, action) => {
        state.loading.notifications = false;
        state.error = action.payload;
      });
  },
});

export const { clearAttendanceState } = attendanceSlice.actions;
export default attendanceSlice.reducer;
