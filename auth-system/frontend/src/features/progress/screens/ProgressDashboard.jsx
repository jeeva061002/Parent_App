import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowLeft, Target, TrendingUp, Lightbulb, Users, Activity, Smile, BarChart2, Bell } from 'lucide-react';
import { fetchProgressData } from '../store/progressSlice';
import './Progress.css';

const ProgressDashboard = ({ onBack, onNavigate }) => {
  const dispatch = useDispatch();
  const { overall, isLoading } = useSelector((state) => state.progress);

  useEffect(() => {
    dispatch(fetchProgressData(1)); // Fetching for student ID 1
  }, [dispatch]);

  const menuItems = [
    { title: 'Overall Progress', icon: <Target size={28} />, color: 'indigo', route: 'progress-overall' },
    { title: 'Subject Performance', icon: <BarChart2 size={28} />, color: 'blue', route: 'progress-subjects' },
    { title: 'Strengths & Weaknesses', icon: <TrendingUp size={28} />, color: 'emerald', route: 'progress-strengths' },
    { title: 'Improvement Areas', icon: <Lightbulb size={28} />, color: 'amber', route: 'progress-improvement' },
    { title: 'Teacher Comments', icon: <Users size={28} />, color: 'purple', route: 'progress-remarks' },
    { title: 'Co-Curricular', icon: <Activity size={28} />, color: 'rose', route: 'progress-cocurricular' },
    { title: 'Behaviour Report', icon: <Smile size={28} />, color: 'teal', route: 'progress-behaviour' },
    { title: 'Progress Alerts', icon: <Bell size={28} />, color: 'orange', route: 'progress-alerts' },
  ];

  return (
    <div className="progress-container">
      <div className="progress-header">
        <button className="back-button" onClick={onBack} style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: '8px' }}>
          <ArrowLeft size={24} color="#1e293b" />
        </button>
        <div>
          <h1 className="page-title">Student Progress</h1>
          <p style={{ margin: 0, color: '#64748b', fontSize: '14px' }}>Holistic Analysis & Tracking</p>
        </div>
      </div>

      {isLoading ? (
        <div style={{ textAlign: 'center', padding: '40px', color: '#64748b' }}>Loading progress data...</div>
      ) : (
        <>
          <div className="chart-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px' }} onClick={() => onNavigate('progress-overall')}>
            <div>
              <div style={{ fontSize: '14px', color: '#64748b', fontWeight: '500' }}>Overall Assessment</div>
              <div style={{ fontSize: '32px', fontWeight: '800', color: '#1e293b', marginTop: '4px' }}>
                {overall ? `${overall.overall_progress}%` : '--'}
              </div>
            </div>
            <div style={{ background: '#f0fdf4', color: '#15803d', padding: '8px 16px', borderRadius: '20px', fontWeight: '600' }}>
              Excellent
            </div>
          </div>

          <div className="menu-grid">
            {menuItems.map((item, index) => (
              <div className="menu-card" key={index} onClick={() => onNavigate(item.route)}>
                <div className={`menu-icon ${item.color}`}>
                  {item.icon}
                </div>
                <div className="menu-title">{item.title}</div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default ProgressDashboard;
