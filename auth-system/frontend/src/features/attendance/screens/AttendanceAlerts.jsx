import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowLeft, Bell, Clock, Calendar, AlertTriangle, Book, Bus, IndianRupee, Home } from 'lucide-react';
import { fetchNotifications } from '../store/attendanceSlice';
import '../components/Attendance.css';

export default function AttendanceAlerts({ onBack }) {
  const dispatch = useDispatch();
  const { notifications } = useSelector((state) => state.attendance);

  useEffect(() => {
    dispatch(fetchNotifications());
  }, [dispatch]);

  const getAlertClass = (type) => {
    if (type === 'Attendance') return 'danger';
    if (type === 'Homework' || type === 'Academics') return 'info';
    if (type === 'Fees') return 'warning';
    return 'info';
  };

  const getAlertIcon = (module) => {
    if (module === 'Attendance') return <AlertTriangle size={18} />;
    if (module === 'Homework' || module === 'Academics') return <Book size={18} />;
    if (module === 'Fees') return <IndianRupee size={18} />;
    if (module === 'Transport') return <Bus size={18} />;
    if (module === 'Leave') return <Calendar size={18} />;
    if (module === 'Announcements') return <Home size={18} />;
    return <Bell size={18} />;
  };

  const formatDate = (dateString) => {
    const d = new Date(dateString);
    return d.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="attendance-screen slide-in">
      <div className="attn-header" style={{ background: '#4c249f', display: 'flex', alignItems: 'center', gap: '16px' }}>
        <button className="attn-back-btn" onClick={onBack}>
          <ArrowLeft size={20} />
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Bell size={24} color="#f472b6" />
          <h1 style={{ margin: 0 }}>Notifications</h1>
        </div>
      </div>

      <div style={{ padding: '16px 0' }}>
        {Array.isArray(notifications) && notifications.length > 0 ? notifications.map((item, idx) => (
          <div className={`alert-card ${getAlertClass(item.module)} ${!item.is_read ? 'unread' : ''}`} key={idx} style={{ position: 'relative', borderLeft: !item.is_read ? '4px solid #3b82f6' : 'none' }}>
            <div className="alert-icon-wrapper" style={{ color: item.module === 'Attendance' ? '#ef4444' : item.module === 'Fees' ? '#f59e0b' : '#3b82f6' }}>
              {getAlertIcon(item.module)}
            </div>
            <div className="alert-content">
              <h4>{item.title}</h4>
              <p>{item.message}</p>
              <span>{formatDate(item.created_at)}</span>
            </div>
          </div>
        )) : (
          <div style={{ textAlign: 'center', padding: '40px', color: '#9ca3af' }}>
            No notifications available.
          </div>
        )}
      </div>
    </div>
  );
}
