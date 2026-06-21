import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowLeft, Calendar } from 'lucide-react';
import { fetchLeaveHistory } from '../store/attendanceSlice';
import '../components/Attendance.css';

export default function LeaveHistory({ studentId = 1, onBack }) {
  const dispatch = useDispatch();
  const { leaveHistory } = useSelector((state) => state.attendance);

  useEffect(() => {
    dispatch(fetchLeaveHistory(studentId));
  }, [dispatch, studentId]);

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    // Prevent timezone offsets by splitting date parts
    const parts = dateStr.split('-');
    if (parts.length === 3) {
      const year = parseInt(parts[0], 10);
      const month = parseInt(parts[1], 10) - 1;
      const day = parseInt(parts[2], 10);
      const dateObj = new Date(year, month, day);
      return dateObj.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
    }
    return dateStr;
  };

  return (
    <div className="attendance-screen slide-in">
      <div className="attn-header" style={{ background: 'linear-gradient(135deg, #0d9488, #0f766e)' }}>
        <button className="attn-back-btn" onClick={onBack}>
          <ArrowLeft size={20} />
        </button>
        <h1>Leave History</h1>
      </div>

      <div style={{ padding: '16px' }} className="history-list">
        {leaveHistory && leaveHistory.length > 0 ? (
          leaveHistory.map((item, idx) => (
            <div className="history-card" key={idx}>
              <div className="history-card-left">
                <h4>{item.reason}</h4>
                <p style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '4px' }}>
                  <Calendar size={13} color="#9ca3af" />
                  {formatDate(item.from_date)} - {formatDate(item.to_date)}
                </p>
              </div>
              <span className={`status-indicator ${item.status.toLowerCase()}`}>
                {item.status}
              </span>
            </div>
          ))
        ) : (
          <div style={{ textAlign: 'center', padding: '40px', color: '#9ca3af' }}>
            No leave records found.
          </div>
        )}
      </div>
    </div>
  );
}
