import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import feesService from '../services/feesService';

export const fetchFeeSummary = createAsyncThunk(
  'fees/fetchSummary',
  async (studentId, { rejectWithValue }) => {
    try {
      return await feesService.getSummary(studentId);
    } catch (error) {
      return rejectWithValue(error.response?.data?.detail || 'Failed to fetch fee summary');
    }
  }
);

export const fetchFeeBreakdown = createAsyncThunk(
  'fees/fetchBreakdown',
  async (studentId, { rejectWithValue }) => {
    try {
      return await feesService.getBreakdown(studentId);
    } catch (error) {
      return rejectWithValue(error.response?.data?.detail || 'Failed to fetch fee breakdown');
    }
  }
);

export const fetchPaymentHistory = createAsyncThunk(
  'fees/fetchHistory',
  async (studentId, { rejectWithValue }) => {
    try {
      return await feesService.getHistory(studentId);
    } catch (error) {
      return rejectWithValue(error.response?.data?.detail || 'Failed to fetch payment history');
    }
  }
);

export const fetchUpcomingDues = createAsyncThunk(
  'fees/fetchUpcoming',
  async (studentId, { rejectWithValue }) => {
    try {
      return await feesService.getUpcoming(studentId);
    } catch (error) {
      return rejectWithValue(error.response?.data?.detail || 'Failed to fetch upcoming dues');
    }
  }
);

export const fetchReceipts = createAsyncThunk(
  'fees/fetchReceipts',
  async (studentId, { rejectWithValue }) => {
    try {
      return await feesService.getReceipts(studentId);
    } catch (error) {
      return rejectWithValue(error.response?.data?.detail || 'Failed to fetch receipts');
    }
  }
);

export const fetchFines = createAsyncThunk(
  'fees/fetchFines',
  async (studentId, { rejectWithValue }) => {
    try {
      return await feesService.getFines(studentId);
    } catch (error) {
      return rejectWithValue(error.response?.data?.detail || 'Failed to fetch fines');
    }
  }
);

export const verifyPayment = createAsyncThunk(
  'fees/verifyPayment',
  async ({ studentId, feeId, rzpPaymentId, rzpOrderId, signature }, { rejectWithValue, dispatch }) => {
    try {
      const data = await feesService.verifyPayment(studentId, feeId, rzpPaymentId, rzpOrderId, signature);
      dispatch(fetchFeeSummary(studentId));
      dispatch(fetchFeeBreakdown(studentId));
      dispatch(fetchPaymentHistory(studentId));
      dispatch(fetchUpcomingDues(studentId));
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.detail || 'Payment verification failed');
    }
  }
);

const initialState = {
  summary: null,
  breakdown: [],
  history: [],
  upcoming: [],
  receipts: [],
  fines: [],
  loading: {
    summary: false,
    breakdown: false,
    history: false,
    upcoming: false,
    receipts: false,
    fines: false,
    payment: false,
  },
  error: null,
};

const feesSlice = createSlice({
  name: 'fees',
  initialState,
  reducers: {
    clearFeesState: (state) => {
      return initialState;
    },
  },
  extraReducers: (builder) => {
    builder
      // Summary
      .addCase(fetchFeeSummary.pending, (state) => { state.loading.summary = true; })
      .addCase(fetchFeeSummary.fulfilled, (state, action) => { state.loading.summary = false; state.summary = action.payload; })
      .addCase(fetchFeeSummary.rejected, (state, action) => { state.loading.summary = false; state.error = action.payload; })
      
      // Breakdown
      .addCase(fetchFeeBreakdown.pending, (state) => { state.loading.breakdown = true; })
      .addCase(fetchFeeBreakdown.fulfilled, (state, action) => { state.loading.breakdown = false; state.breakdown = action.payload; })
      .addCase(fetchFeeBreakdown.rejected, (state, action) => { state.loading.breakdown = false; state.error = action.payload; })
      
      // History
      .addCase(fetchPaymentHistory.pending, (state) => { state.loading.history = true; })
      .addCase(fetchPaymentHistory.fulfilled, (state, action) => { state.loading.history = false; state.history = action.payload; })
      .addCase(fetchPaymentHistory.rejected, (state, action) => { state.loading.history = false; state.error = action.payload; })

      // Upcoming
      .addCase(fetchUpcomingDues.pending, (state) => { state.loading.upcoming = true; })
      .addCase(fetchUpcomingDues.fulfilled, (state, action) => { state.loading.upcoming = false; state.upcoming = action.payload; })
      .addCase(fetchUpcomingDues.rejected, (state, action) => { state.loading.upcoming = false; state.error = action.payload; })

      // Receipts
      .addCase(fetchReceipts.pending, (state) => { state.loading.receipts = true; })
      .addCase(fetchReceipts.fulfilled, (state, action) => { state.loading.receipts = false; state.receipts = action.payload; })
      .addCase(fetchReceipts.rejected, (state, action) => { state.loading.receipts = false; state.error = action.payload; })

      // Fines
      .addCase(fetchFines.pending, (state) => { state.loading.fines = true; })
      .addCase(fetchFines.fulfilled, (state, action) => { state.loading.fines = false; state.fines = action.payload; })
      .addCase(fetchFines.rejected, (state, action) => { state.loading.fines = false; state.error = action.payload; })

      // Verify Payment
      .addCase(verifyPayment.pending, (state) => { state.loading.payment = true; })
      .addCase(verifyPayment.fulfilled, (state) => { state.loading.payment = false; })
      .addCase(verifyPayment.rejected, (state, action) => { state.loading.payment = false; state.error = action.payload; });
  },
});

export const { clearFeesState } = feesSlice.actions;
export default feesSlice.reducer;
