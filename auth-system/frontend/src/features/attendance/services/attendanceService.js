import apiClient from '../api/apiClient';

const attendanceService = {
  getTodayAttendance: async (studentId) => {
    const res = await apiClient.get(`attendance/today/${studentId}`);
    return res.data;
  },

  getMonthlyStats: async (studentId) => {
    const res = await apiClient.get(`attendance/monthly/${studentId}`);
    return res.data;
  },

  getSubjectwiseStats: async (studentId) => {
    const res = await apiClient.get(`attendance/subjectwise/${studentId}`);
    return res.data;
  },

  getLeaveHistory: async (studentId) => {
    const res = await apiClient.get(`leave/history/${studentId}`);
    return res.data;
  },

  getLateHistory: async (studentId) => {
    const res = await apiClient.get(`late/history/${studentId}`);
    return res.data;
  },

  applyLeave: async (studentId, fromDate, toDate, reason, attachmentUrl) => {
    const res = await apiClient.post('leave/apply', {
      student_id: studentId,
      from_date: fromDate,
      to_date: toDate,
      reason,
      attachment_url: attachmentUrl
    });
    return res.data;
  },

  getNotifications: async () => {
    const res = await apiClient.get('notifications');
    return res.data;
  },
};

export default attendanceService;
