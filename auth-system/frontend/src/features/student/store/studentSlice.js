import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchStudentProfile = createAsyncThunk(
  'student/fetchStudentProfile',
  async (studentId, { rejectWithValue }) => {
    try {
      const response = await fetch(`http://localhost:4000/api/students/profile/${studentId}`);
      if (!response.ok) {
        throw new Error('Failed to fetch student profile');
      }
      const data = await response.json();
      return data.profile;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  profile: null,
  status: 'idle',
  error: null,
};

const studentSlice = createSlice({
  name: 'student',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchStudentProfile.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchStudentProfile.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.profile = action.payload;
      })
      .addCase(fetchStudentProfile.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      });
  },
});

export default studentSlice.reducer;
