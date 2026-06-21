import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAcademicData } from '../store/academicSlice';
import { 
  ArrowLeft, BookOpen, FileText, BarChart2, Award, 
  Target, MessageSquare, Download, Bell, Calendar, BadgeIcon, PieChart
} from 'lucide-react';
import './Academic.css';

const AcademicDashboard = ({ onBack, onNavigate }) => {
  const dispatch = useDispatch();
  const { studentInfo, performance, isLoading, isError, message } = useSelector((state) => state.academic);

  useEffect(() => {
    // Assuming student ID is 1 for testing
    dispatch(fetchAcademicData(1));
  }, [dispatch]);

  if (isLoading) {
    return (
      <div className="academic-container">
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading academic records...</p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="academic-container">
        <div className="empty-state" style={{ borderColor: '#ef4444' }}>
          <p style={{ color: '#ef4444' }}>Failed to load academic data: {message}</p>
          <button className="action-button" onClick={() => dispatch(fetchAcademicData(1))}>Retry</button>
        </div>
      </div>
    );
  }

  return (
    <div className="academic-container">
      <div className="academic-header">
        <button className="back-button" onClick={() => onBack()}>
          <ArrowLeft size={24} color="#1e293b" />
        </button>
        <div>
          <h1 className="page-title">Academic Profile</h1>
          <p style={{ margin: 0, color: '#64748b', fontSize: '14px' }}>
            {studentInfo ? `${studentInfo.name} | ${studentInfo.class_name} - ${studentInfo.section}` : 'Loading...'}
          </p>
        </div>
      </div>

      {performance && (
        <div style={{ background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)', borderRadius: '16px', padding: '24px', color: 'white', marginBottom: '24px' }}>
          <h3 style={{ margin: '0 0 16px 0', fontSize: '18px', fontWeight: '600' }}>Overall Performance</h3>
          <div style={{ display: 'flex', gap: '24px' }}>
            <div>
              <div style={{ fontSize: '14px', opacity: 0.9 }}>Average Score</div>
              <div style={{ fontSize: '32px', fontWeight: '700' }}>{performance.average_percentage?.toFixed(1) || 0}%</div>
            </div>
            <div style={{ borderLeft: '1px solid rgba(255,255,255,0.2)', paddingLeft: '24px' }}>
              <div style={{ fontSize: '14px', opacity: 0.9 }}>Top Subject</div>
              <div style={{ fontSize: '20px', fontWeight: '600', marginTop: '8px' }}>{performance.strength_subject || 'N/A'}</div>
            </div>
          </div>
        </div>
      )}

      <h2 style={{ fontSize: '18px', margin: '0 0 16px 0', color: '#1e293b' }}>Academic Tools</h2>
      
      <div className="academic-grid">
        <div className="academic-card" onClick={() => onNavigate('academic-timetable')}>
          <div className="card-icon indigo"><Calendar size={24} /></div>
          <div className="card-content">
            <h3 className="card-title">Exam Schedule</h3>
            <p className="card-desc">View upcoming exams</p>
          </div>
        </div>

        <div className="academic-card" onClick={() => onNavigate('academic-admit-card')}>
          <div className="card-icon red"><Download size={24} /></div>
          <div className="card-content">
            <h3 className="card-title">Admit Card Download</h3>
            <p className="card-desc">Get your hall ticket</p>
          </div>
        </div>

        <div className="academic-card" onClick={() => onNavigate('academic-alerts')}>
          <div className="card-icon green"><Bell size={24} /></div>
          <div className="card-content">
            <h3 className="card-title">Result Declaration</h3>
            <p className="card-desc">Check if results are out</p>
          </div>
        </div>

        <div className="academic-card" onClick={() => onNavigate('academic-exams')}>
          <div className="card-icon orange"><FileText size={24} /></div>
          <div className="card-content">
            <h3 className="card-title">Instant Result</h3>
            <p className="card-desc">View total marks & grades</p>
          </div>
        </div>

        <div className="academic-card" onClick={() => onNavigate('academic-rank')}>
          <div className="card-icon purple"><Award size={24} /></div>
          <div className="card-content">
            <h3 className="card-title">Rank & Grade</h3>
            <p className="card-desc">Class rank & GPA</p>
          </div>
        </div>

        <div className="academic-card" onClick={() => onNavigate('academic-marks')}>
          <div className="card-icon blue"><Target size={24} /></div>
          <div className="card-content">
            <h3 className="card-title">Subject Performance</h3>
            <p className="card-desc">Subject-wise marks</p>
          </div>
        </div>

        <div className="academic-card" onClick={() => onNavigate('academic-graph')}>
          <div className="card-icon teal"><BarChart2 size={24} /></div>
          <div className="card-content">
            <h3 className="card-title">Performance Graph</h3>
            <p className="card-desc">Visualize academic progress</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AcademicDashboard;
