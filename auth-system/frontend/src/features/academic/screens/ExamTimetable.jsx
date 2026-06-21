import React from 'react';
import { useSelector } from 'react-redux';
import { Calendar, Clock, MapPin } from 'lucide-react';
import './Academic.css';

const ExamTimetable = () => {
  const { timetable, isLoading } = useSelector((state) => state.academic);

  if (isLoading) return <div className="loading-state">Loading Timetable...</div>;
  if (!timetable || timetable.length === 0) return <div className="empty-state">No timetable published yet.</div>;

  return (
    <div className="academic-card">
      <h3 className="card-title">Exam Timetable & Schedule</h3>
      <div className="materials-list">
        {timetable.map((item, idx) => (
          <div key={idx} className="material-item">
            <div className="material-info">
              <h4 className="material-title" style={{ fontSize: '18px' }}>{item.subject}</h4>
              <div style={{ display: 'flex', gap: '15px', color: '#666', marginTop: '5px' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Calendar size={14} /> {item.date}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Clock size={14} /> {item.start_time} - {item.end_time}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <MapPin size={14} /> {item.room_number}
                </span>
              </div>
            </div>
            <div className="status-badge" style={{ background: '#e3f2fd', color: '#1976d2' }}>
              Scheduled
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExamTimetable;
