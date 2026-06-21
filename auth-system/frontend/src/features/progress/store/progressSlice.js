import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import progressService from '../services/progressService';

const initialState = {
  overall: null,
  subjectPerformance: [],
  strengths: [],
  weaknesses: [],
  improvementAreas: [],
  teacherComments: [],
  coCurricular: [],
  behaviour: null,
  notifications: [],
  isError: false,
  isSuccess: false,
  isLoading: false,
  message: '',
};

export const fetchProgressData = createAsyncThunk(
  'progress/fetchAll',
  async (studentId, thunkAPI) => {
    try {
      const [
        overall,
        subjectPerformance,
        strengths,
        weaknesses,
        improvementAreas,
        teacherComments,
        coCurricular,
        behaviour,
        notifications
      ] = await Promise.all([
        progressService.getOverallProgress(studentId),
        progressService.getSubjectPerformance(studentId),
        progressService.getStrengths(studentId),
        progressService.getWeaknesses(studentId),
        progressService.getImprovementAreas(studentId),
        progressService.getTeacherComments(studentId),
        progressService.getCoCurricular(studentId),
        progressService.getBehaviourReport(studentId),
        progressService.getNotifications(studentId),
      ]);

      return {
        overall,
        subjectPerformance,
        strengths,
        weaknesses,
        improvementAreas,
        teacherComments,
        coCurricular,
        behaviour,
        notifications
      };
    } catch (error) {
      const message = (error.response && error.response.data && error.response.data.detail) || error.message || error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  }
);

export const progressSlice = createSlice({
  name: 'progress',
  initialState,
  reducers: {
    reset: (state) => {
      state.isLoading = false;
      state.isError = false;
      state.isSuccess = false;
      state.message = '';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProgressData.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchProgressData.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.overall = action.payload.overall;
        state.subjectPerformance = action.payload.subjectPerformance;
        state.strengths = action.payload.strengths;
        state.weaknesses = action.payload.weaknesses;
        state.improvementAreas = action.payload.improvementAreas;
        state.teacherComments = action.payload.teacherComments;
        state.coCurricular = action.payload.coCurricular;
        state.behaviour = action.payload.behaviour;
        state.notifications = action.payload.notifications;
      })
      .addCase(fetchProgressData.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      });
  },
});

export const { reset } = progressSlice.actions;
export default progressSlice.reducer;
