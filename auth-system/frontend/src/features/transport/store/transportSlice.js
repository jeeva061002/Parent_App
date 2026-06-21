import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import transportService from '../services/transportService';

export const fetchDriverInfo = createAsyncThunk('transport/fetchDriver', async (studentId, thunkAPI) => {
  try {
    return await transportService.getDriverInfo(studentId);
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data || error.message);
  }
});

export const fetchInchargeInfo = createAsyncThunk('transport/fetchIncharge', async (studentId, thunkAPI) => {
  try {
    return await transportService.getInchargeInfo(studentId);
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data || error.message);
  }
});

export const fetchRouteDetails = createAsyncThunk('transport/fetchRoutes', async (studentId, thunkAPI) => {
  try {
    return await transportService.getRouteDetails(studentId);
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data || error.message);
  }
});

export const fetchLiveLocation = createAsyncThunk('transport/fetchLocation', async (studentId, thunkAPI) => {
  try {
    return await transportService.getLiveLocation(studentId);
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data || error.message);
  }
});

const initialState = {
  driver: null,
  incharge: null,
  routeDetails: null,
  liveLocation: null,
  loading: {
    driver: false,
    incharge: false,
    routes: false,
    location: false
  },
  error: null,
  wsConnected: false
};

const transportSlice = createSlice({
  name: 'transport',
  initialState,
  reducers: {
    updateLiveLocation: (state, action) => {
      // Receives real-time ws payload: { busId, latitude, longitude, speed, updated_at }
      if (state.liveLocation) {
        state.liveLocation = {
          ...state.liveLocation,
          ...action.payload
        };
      } else {
        state.liveLocation = action.payload;
      }
    },
    setWsConnected: (state, action) => {
      state.wsConnected = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      // Driver Info
      .addCase(fetchDriverInfo.pending, (state) => { state.loading.driver = true; })
      .addCase(fetchDriverInfo.fulfilled, (state, action) => {
        state.loading.driver = false;
        state.driver = action.payload;
      })
      .addCase(fetchDriverInfo.rejected, (state, action) => {
        state.loading.driver = false;
        state.error = action.payload;
      })
      // Incharge Info
      .addCase(fetchInchargeInfo.pending, (state) => { state.loading.incharge = true; })
      .addCase(fetchInchargeInfo.fulfilled, (state, action) => {
        state.loading.incharge = false;
        state.incharge = action.payload;
      })
      .addCase(fetchInchargeInfo.rejected, (state, action) => {
        state.loading.incharge = false;
        state.error = action.payload;
      })
      // Route Details
      .addCase(fetchRouteDetails.pending, (state) => { state.loading.routes = true; })
      .addCase(fetchRouteDetails.fulfilled, (state, action) => {
        state.loading.routes = false;
        state.routeDetails = action.payload;
      })
      .addCase(fetchRouteDetails.rejected, (state, action) => {
        state.loading.routes = false;
        state.error = action.payload;
      })
      // Live Location
      .addCase(fetchLiveLocation.pending, (state) => { state.loading.location = true; })
      .addCase(fetchLiveLocation.fulfilled, (state, action) => {
        state.loading.location = false;
        state.liveLocation = action.payload;
      })
      .addCase(fetchLiveLocation.rejected, (state, action) => {
        state.loading.location = false;
        state.error = action.payload;
      });
  }
});

export const { updateLiveLocation, setWsConnected } = transportSlice.actions;
export default transportSlice.reducer;
