import axios from 'axios';

const API_URL = 'http://localhost:4000/api/v1/academic';

// Get comprehensive student info
const getStudentInfo = async (studentId) => {
  const response = await axios.get(`${API_URL}/student/${studentId}`);
  return response.data;
};

// Get subjects
const getSubjects = async (studentId) => {
  const response = await axios.get(`${API_URL}/subjects/${studentId}`);
  return response.data;
};

// Get exams
const getExams = async (studentId) => {
  const response = await axios.get(`${API_URL}/exams/${studentId}`);
  return response.data;
};

// Get all marks or by exam
const getMarks = async (studentId, examId = null) => {
  const url = examId ? `${API_URL}/marks/${studentId}/${examId}` : `${API_URL}/marks/${studentId}`;
  const response = await axios.get(url);
  return response.data;
};

// Get rank history
const getRankHistory = async (studentId) => {
  const response = await axios.get(`${API_URL}/rank/${studentId}`);
  return response.data;
};

// Get performance analysis
const getPerformance = async (studentId) => {
  const response = await axios.get(`${API_URL}/performance/${studentId}`);
  return response.data;
};

// Get teacher comments
const getComments = async (studentId) => {
  const response = await axios.get(`${API_URL}/comments/${studentId}`);
  return response.data;
};

// Get study materials
const getMaterials = async (studentId) => {
  const response = await axios.get(`${API_URL}/materials/${studentId}`);
  return response.data;
};

// Generate and get report card URL
const getReportCard = async (studentId, examId) => {
  const response = await axios.get(`${API_URL}/report-card/${studentId}/${examId}`);
  return response.data;
};

// Get academic notifications
const getNotifications = async (studentId) => {
  const response = await axios.get(`${API_URL}/notifications/${studentId}`);
  return response.data;
};

// Get exam timetable
const getTimetable = async (studentId) => {
  const response = await axios.get(`${API_URL}/timetable/${studentId}`);
  return response.data;
};

// Get admit card PDF
const getAdmitCard = async (studentId) => {
  const response = await axios.get(`${API_URL}/admit-card/${studentId}`);
  return response.data;
};

// Get unified analytics
const getAnalytics = async (studentId) => {
  const response = await axios.get(`${API_URL}/analytics/${studentId}`);
  return response.data;
};

const academicService = {
  getStudentInfo,
  getSubjects,
  getExams,
  getMarks,
  getRankHistory,
  getPerformance,
  getComments,
  getMaterials,
  getReportCard,
  getNotifications,
  getTimetable,
  getAdmitCard,
  getAnalytics,
};

export default academicService;
