import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  ArrowLeft, CalendarCheck, Clock, Award, Bell, ShieldAlert, FileText, ChevronRight
} from 'lucide-react';
import { 
  fetchTodayAttendance, 
  fetchMonthlyStats, 
  fetchSubjectwiseStats 
} from '../store/attendanceSlice';
import { AttendanceTrendChart, AttendanceStatusRing } from '../components/AttendanceChart';
import '../components/Attendance.css';

export default function AttendanceDashboard({ studentId = 1, onBack, onNavigate }) {
  const [subpage, setSubpage] = useState('menu'); // 'menu', 'daily', 'monthly', 'subject-wise'
  const dispatch = useDispatch();

  const { 
    todayAttendance, 
    monthlyStats, 
    subjectwiseStats, 
    loading 
  } = useSelector((state) => state.attendance);

  useEffect(() => {
    dispatch(fetchTodayAttendance(studentId));
    dispatch(fetchMonthlyStats(studentId));
    dispatch(fetchSubjectwiseStats(studentId));
  }, [dispatch, studentId]);

  // Color mappings for progress/percentages
  const getProgressColorClass = (pct) => {
    if (pct >= 90) return 'green';
    if (pct >= 75) return 'orange';
    return 'red';
  };

  const getStatusColorClass = (status) => {
    if (status === 'Present') return 'present';
    if (status === 'Absent') return 'absent';
    return 'late';
  };

  return (
    <div className="attendance-screen slide-in">
      {/* Dynamic Header */}
      <div className="attn-header">
        <button 
          className="attn-back-btn" 
          onClick={() => subpage === 'menu' ? onBack() : setSubpage('menu')}
        >
          <ArrowLeft size={20} />
        </button>
        <h1>
          {subpage === 'menu' ? 'Attendance' : 
           subpage === 'daily' ? 'Daily Attendance' : 
           subpage === 'monthly' ? 'Monthly Attendance' : 
           'Subject-wise'}
        </h1>
      </div>

      {/* ─── MAIN MENU ─── */}
      {subpage === 'menu' && (
        <div style={{ padding: '16px' }}>
          {/* Top Summary Card */}
          <div className="summary-card" style={{ 
            background: 'linear-gradient(135deg, #0d9488, #0f766e)', 
            borderRadius: '16px', 
            padding: '20px',
            color: 'white',
            display: 'flex',
            justifyContent: 'space-between',
            boxShadow: '0 4px 15px rgba(13, 148, 136, 0.3)',
            marginBottom: '24px'
          }}>
            <div style={{ textAlign: 'center', flex: 1, cursor: 'pointer' }} onClick={() => setSubpage('daily')}>
              <div style={{ fontSize: '13px', opacity: 0.9, marginBottom: '6px' }}>Today</div>
              <div style={{ fontSize: '18px', fontWeight: 'bold' }}>
                {todayAttendance?.status || 'N/A'}
              </div>
            </div>
            <div style={{ width: '1px', background: 'rgba(255,255,255,0.2)' }}></div>
            <div style={{ textAlign: 'center', flex: 1, cursor: 'pointer' }} onClick={() => setSubpage('monthly')}>
              <div style={{ fontSize: '13px', opacity: 0.9, marginBottom: '6px' }}>Monthly</div>
              <div style={{ fontSize: '18px', fontWeight: 'bold' }}>
                {monthlyStats?.percentage || 0}%
              </div>
            </div>
            <div style={{ width: '1px', background: 'rgba(255,255,255,0.2)' }}></div>
            <div style={{ textAlign: 'center', flex: 1, cursor: 'pointer' }} onClick={() => setSubpage('subject-wise')}>
              <div style={{ fontSize: '13px', opacity: 0.9, marginBottom: '6px' }}>Subject-wise</div>
              <div style={{ fontSize: '18px', fontWeight: 'bold' }}>
                Avg
              </div>
            </div>
          </div>

          {/* Premium List Menu */}
          <div className="menu-list-container">
            {/* Group 1: Attendance Records */}
            <div className="menu-list-group">
              <h4 className="menu-group-title">Attendance Records</h4>
              <button className="menu-list-item" onClick={() => setSubpage('daily')}>
                <div className="menu-item-icon bg-green"><CalendarCheck size={20} /></div>
                <div className="menu-item-content">
                  <span className="menu-item-title">Daily Attendance</span>
                  <span className="menu-item-desc">View daily check-ins and schedule</span>
                </div>
                <ChevronRight size={18} className="menu-item-arrow" />
              </button>
              
              <button className="menu-list-item" onClick={() => setSubpage('monthly')}>
                <div className="menu-item-icon bg-blue"><Award size={20} /></div>
                <div className="menu-item-content">
                  <span className="menu-item-title">Monthly Statistics</span>
                  <span className="menu-item-desc">Overall percentage and trends</span>
                </div>
                <ChevronRight size={18} className="menu-item-arrow" />
              </button>

              <button className="menu-list-item" onClick={() => setSubpage('subject-wise')}>
                <div className="menu-item-icon bg-orange"><FileText size={20} /></div>
                <div className="menu-item-content">
                  <span className="menu-item-title">Subject-wise</span>
                  <span className="menu-item-desc">Detailed attendance per subject</span>
                </div>
                <ChevronRight size={18} className="menu-item-arrow" />
              </button>
            </div>

            {/* Group 2: Leave Management */}
            <div className="menu-list-group">
              <h4 className="menu-group-title">Leave Management</h4>
              <button className="menu-list-item" onClick={() => onNavigate('leave_apply')}>
                <div className="menu-item-icon bg-teal"><CalendarCheck size={20} /></div>
                <div className="menu-item-content">
                  <span className="menu-item-title">Apply for Leave</span>
                  <span className="menu-item-desc">Submit a new leave application</span>
                </div>
                <ChevronRight size={18} className="menu-item-arrow" />
              </button>

              <button className="menu-list-item" onClick={() => onNavigate('leaves')}>
                <div className="menu-item-icon bg-purple"><Clock size={20} /></div>
                <div className="menu-item-content">
                  <span className="menu-item-title">Leave History</span>
                  <span className="menu-item-desc">Past approved and pending leaves</span>
                </div>
                <ChevronRight size={18} className="menu-item-arrow" />
              </button>

              <button className="menu-list-item" onClick={() => onNavigate('lates')}>
                <div className="menu-item-icon bg-red"><ShieldAlert size={20} /></div>
                <div className="menu-item-content">
                  <span className="menu-item-title">Late Arrivals</span>
                  <span className="menu-item-desc">Records of late coming</span>
                </div>
                <ChevronRight size={18} className="menu-item-arrow" />
              </button>
            </div>

            {/* Group 3: Notifications */}
            <div className="menu-list-group">
              <h4 className="menu-group-title">Notifications</h4>
              <button className="menu-list-item" onClick={() => onNavigate('alerts')}>
                <div className="menu-item-icon bg-yellow"><Bell size={20} /></div>
                <div className="menu-item-content">
                  <span className="menu-item-title">Attendance Alerts</span>
                  <span className="menu-item-desc">Important warnings and updates</span>
                </div>
                <ChevronRight size={18} className="menu-item-arrow" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ─── DAILY ATTENDANCE SUBPAGE ─── */}
      {subpage === 'daily' && (
        <div style={{ padding: '16px' }}>
          {todayAttendance ? (
            <div className={`status-banner ${todayAttendance.status === 'Absent' ? 'absent' : todayAttendance.status === 'Late' ? 'late' : ''}`}>
              <div className={`status-badge-icon ${getStatusColorClass(todayAttendance.status)}`}>
                <CalendarCheck size={24} />
              </div>
              <div className="status-info">
                <h3>{todayAttendance.status}</h3>
                <p>{todayAttendance.status === 'Late' ? 'Arrived late' : todayAttendance.status === 'Present' ? 'On Time' : 'Not marked yet'}</p>
              </div>
            </div>
          ) : (
            <div className="status-banner">
              <div className="status-badge-icon present">
                <CalendarCheck size={24} />
              </div>
              <div className="status-info">
                <h3>Present</h3>
                <p>On Time</p>
              </div>
            </div>
          )}

          {/* Daily check-in check-out card */}
          <div className="detail-grid">
            <div className="detail-card">
              <span>Check-In Time</span>
              <strong>{todayAttendance?.check_in_time ? todayAttendance.check_in_time.substring(0, 5) : '08:45 AM'}</strong>
            </div>
            <div className="detail-card">
              <span>Check-Out Time</span>
              <strong>{todayAttendance?.check_out_time ? todayAttendance.check_out_time.substring(0, 5) : '03:30 PM'}</strong>
            </div>
          </div>

          {/* Today's Classes List */}
          <div className="classes-header" style={{ marginTop: '20px' }}>
            <div className="section-title" style={{ padding: 0, margin: 0 }}>Today's Classes</div>
          </div>
          <div className="classes-list" style={{ marginTop: '8px' }}>
            <div className="class-item">
              <div className="class-info">
                <span className="class-num">1.</span>
                <span>Mathematics</span>
              </div>
              <div className="class-time" style={{ color: '#10b981', fontWeight: '600' }}>Present</div>
            </div>
            <div className="class-item">
              <div className="class-info">
                <span className="class-num">2.</span>
                <span>Science</span>
              </div>
              <div className="class-time" style={{ color: '#10b981', fontWeight: '600' }}>Present</div>
            </div>
            <div className="class-item">
              <div className="class-info">
                <span className="class-num">3.</span>
                <span>English</span>
              </div>
              <div className="class-time" style={{ color: '#10b981', fontWeight: '600' }}>Present</div>
            </div>
            <div className="class-item">
              <div className="class-info">
                <span className="class-num">4.</span>
                <span>Social Science</span>
              </div>
              <div className="class-time" style={{ color: '#10b981', fontWeight: '600' }}>Present</div>
            </div>
            <div className="class-item">
              <div className="class-info">
                <span className="class-num">5.</span>
                <span>Hindi</span>
              </div>
              <div className="class-time" style={{ color: '#10b981', fontWeight: '600' }}>Present</div>
            </div>
            <div className="class-item">
              <div className="class-info">
                <span className="class-num">6.</span>
                <span>Computer</span>
              </div>
              <div className="class-time" style={{ color: '#10b981', fontWeight: '600' }}>Present</div>
            </div>
          </div>
        </div>
      )}

      {/* ─── MONTHLY ATTENDANCE SUBPAGE ─── */}
      {subpage === 'monthly' && (
        <div style={{ padding: '16px' }}>
          {/* Progress Ring Card */}
          <div className="progress-ring-card">
            <div className="progress-ring-wrapper">
              {/* Circular SVG Ring */}
              <svg width="120" height="120">
                <circle cx="60" cy="60" r="50" fill="transparent" stroke="#f3f4f6" strokeWidth="10" />
                <circle 
                  cx="60" 
                  cy="60" 
                  r="50" 
                  fill="transparent" 
                  stroke={monthlyStats.percentage >= 90 ? '#10b981' : monthlyStats.percentage >= 75 ? '#f59e0b' : '#ef4444'} 
                  strokeWidth="10" 
                  strokeDasharray={2 * Math.PI * 50}
                  strokeDashoffset={2 * Math.PI * 50 - (monthlyStats.percentage / 100) * 2 * Math.PI * 50}
                  strokeLinecap="round"
                  transform="rotate(-90 60 60)"
                />
              </svg>
              <div className="progress-ring-text">
                <span className="progress-ring-percent">{monthlyStats.percentage}%</span>
                <span className="progress-ring-label">This Month</span>
              </div>
            </div>
          </div>

          {/* Mini Stats Summary Boxes */}
          <div className="mini-stats-row">
            <div className="mini-stat-box">
              <span className="mini-stat-label">Total</span>
              <span className="mini-stat-val">{monthlyStats.total_days}</span>
            </div>
            <div className="mini-stat-box">
              <span className="mini-stat-label">Present</span>
              <span className="mini-stat-val present">{monthlyStats.present_days}</span>
            </div>
            <div className="mini-stat-box">
              <span className="mini-stat-label">Absent</span>
              <span className="mini-stat-val absent">{monthlyStats.absent_days}</span>
            </div>
            <div className="mini-stat-box">
              <span className="mini-stat-label">Leave</span>
              <span className="mini-stat-val leave">{monthlyStats.leave_days}</span>
            </div>
            <div className="mini-stat-box">
              <span className="mini-stat-label">Late</span>
              <span className="mini-stat-val late">{monthlyStats.late_days}</span>
            </div>
          </div>

          <AttendanceTrendChart />
          <AttendanceStatusRing stats={monthlyStats} />
        </div>
      )}

      {/* ─── SUBJECT-WISE ATTENDANCE SUBPAGE ─── */}
      {subpage === 'subject-wise' && (
        <div className="subject-stats-list" style={{ padding: '16px' }}>
          {subjectwiseStats && subjectwiseStats.length > 0 ? (
            subjectwiseStats.map((item, idx) => (
              <div className="subject-item-card" key={idx}>
                <div className="subject-header">
                  <span className="subject-title">{item.subject_name}</span>
                  <span className={`subject-pct-val ${getProgressColorClass(item.percentage)}`}>
                    {item.percentage}%
                  </span>
                </div>
                <div className="subject-progress-bg">
                  <div 
                    className={`subject-progress-fill ${getProgressColorClass(item.percentage)}`}
                    style={{ width: `${item.percentage}%` }}
                  ></div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#9ca3af', fontWeight: '500' }}>
                  <span>Classes Attended</span>
                  <span>{item.present_count} / {item.total_count}</span>
                </div>
              </div>
            ))
          ) : (
            <div style={{ textAlign: 'center', padding: '40px', color: '#9ca3af' }}>
              No subject-wise records found.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
