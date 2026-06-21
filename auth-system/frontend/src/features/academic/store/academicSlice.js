import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import academicService from '../services/academicService';

// Async Thunks
export const fetchAcademicData = createAsyncThunk(
  'academic/fetchAll',
  async (studentId, thunkAPI) => {
    try {
      const [
        studentInfo,
        subjects,
        exams,
        allMarks,
        rankHistory,
        performance,
        comments,
        materials,
        notifications,
        timetable,
        analytics
      ] = await Promise.all([
        academicService.getStudentInfo(studentId),
        academicService.getSubjects(studentId),
        academicService.getExams(studentId),
        academicService.getMarks(studentId),
        academicService.getRankHistory(studentId),
        academicService.getPerformance(studentId),
        academicService.getComments(studentId),
        academicService.getMaterials(studentId),
        academicService.getNotifications(studentId),
        academicService.getTimetable(studentId),
        academicService.getAnalytics(studentId),
      ]);
      return {
        studentInfo,
        subjects,
        exams,
        marks: allMarks,
        rankHistory,
        performance,
        comments,
        materials,
        notifications,
        timetable,
        analytics
      };
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.detail || 'Failed to fetch academic data');
    }
  }
);

export const generateReportCard = createAsyncThunk(
  'academic/generateReportCard',
  async ({ studentId, examId }, thunkAPI) => {
    try {
      return await academicService.getReportCard(studentId, examId);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.detail || 'Failed to generate report card');
    }
  }
);

export const generateAdmitCard = createAsyncThunk(
  'academic/generateAdmitCard',
  async (studentId, thunkAPI) => {
    try {
      return await academicService.getAdmitCard(studentId);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.detail || 'Failed to generate admit card');
    }
  }
);

const initialState = {
  studentInfo: null,
  subjects: [],
  exams: [],
  marks: [],
  rankHistory: [],
  performance: null,
  comments: [],
  materials: [],
  notifications: [],
  timetable: [],
  analytics: null,
  reportCardInfo: null,
  admitCardInfo: null,
  
  isLoading: false,
  isError: false,
  isSuccess: false,
  message: '',
};

const academicSlice = createSlice({
  name: 'academic',
  initialState,
  reducers: {
    resetAcademicState: (state) => {
      state.isLoading = false;
      state.isError = false;
      state.isSuccess = false;
      state.message = '';
    },
    // For websocket live updates
    updateLiveMarks: (state, action) => {
      // Logic to update marks dynamically when Teacher App sends updates
      const updatedMark = action.payload;
      const index = state.marks.findIndex(m => m.mark_id === updatedMark.mark_id);
      if (index !== -1) {
        state.marks[index] = updatedMark;
      } else {
        state.marks.push(updatedMark);
      }
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAcademicData.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchAcademicData.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.studentInfo = action.payload.studentInfo;
        state.subjects = action.payload.subjects;
        state.exams = action.payload.exams;
        state.marks = action.payload.marks;
        state.rankHistory = action.payload.rankHistory;
        state.performance = action.payload.performance;
        state.comments = action.payload.comments;
        state.materials = action.payload.materials;
        state.notifications = action.payload.notifications;
        state.timetable = action.payload.timetable;
        state.analytics = action.payload.analytics;
      })
      .addCase(fetchAcademicData.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(generateReportCard.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(generateReportCard.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.reportCardInfo = action.payload;
      })
      .addCase(generateReportCard.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(generateAdmitCard.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(generateAdmitCard.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.admitCardInfo = action.payload;
      })
      .addCase(generateAdmitCard.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      });
  },
});

export const { resetAcademicState, updateLiveMarks } = academicSlice.actions;
export default academicSlice.reducer;
