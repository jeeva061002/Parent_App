import axios from 'axios';

const API_URL = 'http://localhost:4000/api/v1/progress';

const getOverallProgress = async (studentId) => {
  const response = await axios.get(`${API_URL}/overall/${studentId}`);
  return response.data;
};

const getSubjectPerformance = async (studentId) => {
  const response = await axios.get(`${API_URL}/subject-performance/${studentId}`);
  return response.data;
};

const getStrengths = async (studentId) => {
  const response = await axios.get(`${API_URL}/strengths/${studentId}`);
  return response.data;
};

const getWeaknesses = async (studentId) => {
  const response = await axios.get(`${API_URL}/weaknesses/${studentId}`);
  return response.data;
};

const getImprovementAreas = async (studentId) => {
  const response = await axios.get(`${API_URL}/improvement-areas/${studentId}`);
  return response.data;
};

const getTeacherComments = async (studentId) => {
  const response = await axios.get(`${API_URL}/teacher-comments/${studentId}`);
  return response.data;
};

const getCoCurricular = async (studentId) => {
  const response = await axios.get(`${API_URL}/co-curricular/${studentId}`);
  return response.data;
};

const getBehaviourReport = async (studentId) => {
  const response = await axios.get(`${API_URL}/behaviour/${studentId}`);
  return response.data;
};

const getNotifications = async (studentId) => {
  const response = await axios.get(`${API_URL}/notifications/${studentId}`);
  return response.data;
};

const progressService = {
  getOverallProgress,
  getSubjectPerformance,
  getStrengths,
  getWeaknesses,
  getImprovementAreas,
  getTeacherComments,
  getCoCurricular,
  getBehaviourReport,
  getNotifications
};

export default progressService;
