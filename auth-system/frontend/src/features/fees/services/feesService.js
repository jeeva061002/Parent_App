import apiClient from '../../attendance/api/apiClient';

const feesService = {
  getSummary: async (studentId) => {
    const res = await apiClient.get(`fees/summary/${studentId}`);
    return res.data;
  },

  getBreakdown: async (studentId) => {
    const res = await apiClient.get(`fees/breakdown/${studentId}`);
    return res.data;
  },

  getHistory: async (studentId) => {
    const res = await apiClient.get(`fees/history/${studentId}`);
    return res.data;
  },

  getUpcoming: async (studentId) => {
    const res = await apiClient.get(`fees/upcoming/${studentId}`);
    return res.data;
  },

  getReceipts: async (studentId) => {
    const res = await apiClient.get(`fees/receipts/${studentId}`);
    return res.data;
  },

  getFines: async (studentId) => {
    const res = await apiClient.get(`fees/fines/${studentId}`);
    return res.data;
  },

  createOrder: async (studentId, feeId, amount) => {
    const res = await apiClient.post('fees/create-order', {
      student_id: studentId,
      fee_id: feeId,
      amount: amount
    });
    return res.data;
  },

  verifyPayment: async (studentId, feeId, rzpPaymentId, rzpOrderId, signature) => {
    const res = await apiClient.post('fees/verify-payment', {
      student_id: studentId,
      fee_id: feeId,
      razorpay_payment_id: rzpPaymentId,
      razorpay_order_id: rzpOrderId,
      razorpay_signature: signature
    });
    return res.data;
  }
};

export default feesService;
