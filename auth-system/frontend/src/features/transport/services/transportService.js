import apiClient from '../../attendance/api/apiClient';

const transportService = {
  getDriverInfo: async (studentId) => {
    const res = await apiClient.get(`transport/driver/${studentId}`);
    return res.data;
  },

  getInchargeInfo: async (studentId) => {
    const res = await apiClient.get(`transport/incharge/${studentId}`);
    return res.data;
  },

  getRouteDetails: async (studentId) => {
    const res = await apiClient.get(`transport/routes/${studentId}`);
    return res.data;
  },

  getLiveLocation: async (studentId) => {
    const res = await apiClient.get(`transport/location/${studentId}`);
    return res.data;
  }
};

export default transportService;
