import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchHealthData = createAsyncThunk(
  'health/fetchHealthData',
  async (studentId) => {
    // In a real app, this would be an API call
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          overview: {
            status: "Good",
            bloodGroup: "B+",
            allergies: "None",
            chronicConditions: "None",
            currentMedication: "None",
            organDonor: "No",
            lastUpdated: "12 May 2024"
          },
          vaccinations: [
            { name: "BCG", date: "05 Jun 2014", status: "Completed" },
            { name: "DPT (1st Dose)", date: "05 Jul 2014", status: "Completed" },
            { name: "DPT (2nd Dose)", date: "05 Sep 2014", status: "Completed" },
            { name: "DPT (Booster)", date: "05 Jan 2015", status: "Completed" },
            { name: "Polio (OPV 1)", date: "05 Jul 2014", status: "Completed" }
          ],
          medicalHistory: [
            { date: "12 Feb 2023", condition: "Fever", description: "Visited clinic. Prescribed medication." },
            { date: "05 Nov 2022", condition: "Cold & Cough", description: "Treated with basic medication." },
            { date: "20 Aug 2021", condition: "Sprain", description: "Right leg sprain during sports." },
            { date: "10 Mar 2020", condition: "Allergy", description: "Seasonal allergy." }
          ],
          checkupReports: {
            latestReportDate: "12 May 2024",
            type: "Annual Health Checkup",
            status: "Good",
            details: [
              { param: "Hemoglobin", value: "13.2 g/dL", status: "Normal" },
              { param: "Vision (Right)", value: "6/6", status: "Normal" },
              { param: "Vision (Left)", value: "6/6", status: "Normal" },
              { param: "Hearing", value: "Normal", status: "Normal" },
              { param: "Dental", value: "Good", status: "Normal" },
              { param: "General Health", value: "Good", status: "Normal" }
            ]
          },
          growth: {
            currentBMI: 18.6,
            bmiStatus: "Normal",
            healthyRange: "16.0 - 20.5",
            lastUpdated: "12 May 2024",
            dataPoints: [
              { date: "May 23", bmi: 16.2 },
              { date: "Aug 23", bmi: 17.1 },
              { date: "Nov 23", bmi: 17.8 },
              { date: "May 24", bmi: 18.6 }
            ]
          },
          alerts: {
            upcoming: [
              { title: "Flu Vaccine", date: "Due on 15 Jun 2024", type: "vaccine" },
              { title: "DPT Booster", date: "Due on 05 Jan 2025", type: "vaccine" },
              { title: "Health Checkup", date: "Due on 12 May 2025", type: "checkup" },
              { title: "Dental Checkup", date: "Due on 20 Aug 2024", type: "checkup" }
            ],
            past: []
          },
          emergencyContacts: [
            { name: "Suresh Kumar", relation: "Father", phone: "+91 98765 43210", isPrimary: true },
            { name: "Meena Kumar", relation: "Mother", phone: "+91 91234 56789", isPrimary: false },
            { name: "Dr. Arun Kumar", relation: "Family Doctor", phone: "+91 99887 76655", isPrimary: false },
            { name: "City Hospital", relation: "24x7 Emergency", phone: "+91 44 2233 4455", isPrimary: false }
          ]
        });
      }, 500);
    });
  }
);

const healthSlice = createSlice({
  name: 'health',
  initialState: {
    data: null,
    status: 'idle',
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchHealthData.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchHealthData.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
      })
      .addCase(fetchHealthData.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export default healthSlice.reducer;
