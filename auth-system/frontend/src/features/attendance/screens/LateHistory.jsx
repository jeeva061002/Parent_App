import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowLeft, Clock, Calendar } from 'lucide-react';
import { fetchLateHistory } from '../store/attendanceSlice';
import '../components/Attendance.css';

export default function LateHistory({ studentId = 1, onBack }) {
  const dispatch = useDispatch();
  const { lateHistory } = useSelector((state) => state.attendance);

  useEffect(() => {
    dispatch(fetchLateHistory(studentId));
  }, [dispatch, studentId]);

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const parts = dateStr.split('-');
    if (parts.length === 3) {
      const year = parseInt(parts[0], 10);
      const month = parseInt(parts[1], 10) - 1;
      const day = parseInt(parts[2], 10);
      const dateObj = new Date(year, month, day);
      return dateObj.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric', weekday: 'short' });
    }
    return dateStr;
  };

  return (
    <div className="attendance-screen slide-in">
      <div className="attn-header" style={{ background: 'linear-gradient(135deg, #059669, #15803d)' }}>
        <button className="attn-back-btn" onClick={onBack}>
          <ArrowLeft size={20} />
        </button>
        <h1>Late Coming History</h1>
      </div>

      <div style={{ padding: '16px' }} className="history-list">
        {lateHistory && lateHistory.length > 0 ? (
          lateHistory.map((item, idx) => (
            <div className="history-card" key={idx}>
              <div className="history-card-left">
                <h4>Late Arrival</h4>
                <p style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '4px' }}>
                  <Calendar size={13} color="#9ca3af" />
                  {formatDate(item.date)}
                </p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#d97706', fontWeight: '700', fontSize: '13px' }}>
                <Clock size={14} />
                {item.arrival_time ? item.arrival_time.substring(0, 5) : ''} AM
              </div>
            </div>
          ))
        ) : (
          <div style={{ textAlign: 'center', padding: '40px', color: '#9ca3af' }}>
            No late arrival records found.
          </div>
        )}
      </div>
    </div>
  );
}
