import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchNotifications } from '../features/attendance/store/attendanceSlice';
import { fetchFeeSummary } from '../features/fees/store/feesSlice';
import { fetchRouteDetails } from '../features/transport/store/transportSlice';
import { fetchAcademicData } from '../features/academic/store/academicSlice';
import './Dashboard.css';
import { 
  Bell, 
  ArrowRightLeft, 
  CalendarCheck, 
  FileText, 
  IndianRupee, 
  Bus, 
  MessageSquare, 
  BarChart2, 
  MoreHorizontal,
  ChevronRight,
  Home,
  BookOpen,
  CalendarDays,
  User,
  PieChart,
  Bot,
  Heart
} from 'lucide-react';

export default function Dashboard({ user, student, linkedStudents, onSwitchStudent, onLogout, onNavigate }) {
  const dispatch = useDispatch();
  const { notifications } = useSelector((state) => state.attendance);
  const { summary } = useSelector((state) => state.fees);
  const { routeDetails } = useSelector((state) => state.transport);
  const { performance } = useSelector((state) => state.academic);
  
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    dispatch(fetchNotifications());
    dispatch(fetchFeeSummary(1)); // Rahul's ID is 1
    dispatch(fetchRouteDetails(1));
    dispatch(fetchAcademicData(1));
  }, [dispatch]);

  const unreadCount = Array.isArray(notifications) ? notifications.filter(n => !n.is_read).length : 0;

  // Extract initials for the avatar
  const getInitials = (name) => {
    if (!name) return '?';
    const parts = name.split(' ');
    if (parts.length > 1) return (parts[0][0] + parts[1][0]).toUpperCase();
    return name[0].toUpperCase();
  };

  return (
    <div className="dashboard-container slide-in">
      
      {/* 1. Header */}
      <div className="dash-header">
        <div className="header-top">
          <div>
            <div className="greeting">Good Morning,</div>
            <div className="user-name">
              {user.name || 'Ravi Kumar'} 👋
            </div>
          </div>
          <button className="notification-btn" onClick={() => onNavigate('alerts')}>
            <Bell size={20} />
            {unreadCount > 0 && <span className="notification-badge">{unreadCount}</span>}
          </button>
        </div>
      </div>

      {/* 2. Student Selector */}
      <div style={{ position: 'relative' }}>
        <div className="student-selector" style={{ cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="student-info" onClick={() => onNavigate('student-overview')} style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
            <div className="student-avatar">
              {/* If we had an image: <img src="url" /> */}
              {getInitials(student?.name || user?.name || 'Rahul Kumar')}
            </div>
            <div className="student-details">
              <h3>{student?.name || 'Rahul Kumar'}</h3>
              <p>Class 8 - A</p>
            </div>
          </div>
          <div onClick={(e) => { e.stopPropagation(); setShowDropdown(!showDropdown); }} style={{ padding: '8px' }}>
            <ArrowRightLeft size={20} color="#6b7280" />
          </div>
        </div>

        {showDropdown && linkedStudents && linkedStudents.length > 0 && (
          <div className="student-dropdown" style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            background: 'white',
            borderRadius: '12px',
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
            zIndex: 10,
            marginTop: '8px',
            overflow: 'hidden',
            border: '1px solid #e5e7eb'
          }}>
            {linkedStudents.map((stu, idx) => (
              <div 
                key={idx} 
                onClick={() => {
                  onSwitchStudent(stu);
                  setShowDropdown(false);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px 16px',
                  cursor: 'pointer',
                  borderBottom: idx < linkedStudents.length - 1 ? '1px solid #f3f4f6' : 'none',
                  background: student?.admission_no === stu.admission_no ? '#f3f4f6' : 'white'
                }}
              >
                <div className="student-avatar" style={{ width: '40px', height: '40px', fontSize: '14px' }}>
                  {getInitials(stu.name)}
                </div>
                <div>
                  <div style={{ fontWeight: '600', fontSize: '14px', color: '#1f2937' }}>{stu.name}</div>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>Adm No: {stu.admission_no}</div>
                </div>
              </div>
            ))}
            <div 
              onClick={() => onNavigate('profile')}
              style={{
                padding: '12px 16px',
                textAlign: 'center',
                color: '#ec4899',
                fontWeight: '600',
                fontSize: '14px',
                cursor: 'pointer',
                background: '#fdf2f8',
                borderTop: '1px solid #fbcfe8'
              }}
            >
              + Add New Child
            </div>
          </div>
        )}
      </div>

      {/* 3. Overview Cards (Stats) */}
      <div className="overview-grid">
        <div className="stat-card" onClick={() => onNavigate('attendance')} style={{ cursor: 'pointer' }}>
          <div className="stat-header">
            <div className="stat-icon green">
              <CalendarCheck size={16} />
            </div>
            Attendance
          </div>
          <div className="stat-value">92%</div>
          <div className="stat-sub">This Month</div>
        </div>
        
        <div className="stat-card" onClick={() => onNavigate('academic')} style={{ cursor: 'pointer' }}>
          <div className="stat-header">
            <div className="stat-icon purple">
              <BookOpen size={16} />
            </div>
            Exam Marks
          </div>
          <div className="stat-value">{performance ? `${performance.average_percentage}%` : '88%'}</div>
          <div className="stat-sub">Average</div>
        </div>

        <div className="stat-card" onClick={() => onNavigate('fees')} style={{ cursor: 'pointer' }}>
          <div className="stat-header">
            <div className="stat-icon red">
              <IndianRupee size={16} />
            </div>
            Due Fees
          </div>
          <div className="stat-value">₹{summary?.pendingAmount?.toLocaleString() || '0'}</div>
          <div className="stat-sub action">Pay Now</div>
        </div>

        <div className="stat-card" onClick={() => onNavigate('transport')} style={{ cursor: 'pointer' }}>
          <div className="stat-header">
            <div className="stat-icon blue">
              <Bus size={16} />
            </div>
            Bus Status
          </div>
          <div className="stat-value" style={{fontSize: '18px'}}>{routeDetails?.bus_number || 'TN 09 AB 1234'}</div>
          <div className="stat-sub success">Track</div>
        </div>
      </div>

      {/* 4. Quick Access Grid */}
      <div className="section-title">Quick Access</div>
      <div className="quick-access-grid">
        <button className="qa-item" onClick={() => onNavigate('attendance')}>
          <div className="qa-icon green"><CalendarCheck size={24} /></div>
          <span className="qa-label">Attendance</span>
        </button>
        <button className="qa-item" onClick={() => onNavigate('academic')}>
          <div className="qa-icon orange"><BookOpen size={24} /></div>
          <span className="qa-label">Academics</span>
        </button>
        <button className="qa-item" onClick={() => onNavigate('fees')}>
          <div className="qa-icon red"><IndianRupee size={24} /></div>
          <span className="qa-label">Fee Payment</span>
        </button>
        <button className="qa-item" onClick={() => onNavigate('transport')}>
          <div className="qa-icon blue"><Bus size={24} /></div>
          <span className="qa-label">Bus Tracking</span>
        </button>
        
        <button className="qa-item" onClick={() => onNavigate('communications')}>
          <div className="qa-icon green"><MessageSquare size={24} /></div>
          <span className="qa-label">Communications</span>
        </button>

        <button className="qa-item" onClick={() => onNavigate('academic-exams')}>
          <div className="qa-icon purple"><FileText size={24} /></div>
          <span className="qa-label">Results</span>
        </button>

        <button className="qa-item" onClick={() => onNavigate('progress')}>
          <div className="qa-icon teal"><PieChart size={24} /></div>
          <span className="qa-label">Progress</span>
        </button>
        <button className="qa-item" onClick={() => onNavigate('health')}>
          <div className="qa-icon red"><Heart size={24} /></div>
          <span className="qa-label">Health</span>
        </button>
        <button className="qa-item">
          <div className="qa-icon gray"><MoreHorizontal size={24} /></div>
          <span className="qa-label">More</span>
        </button>
      </div>

      {/* 5. Today's Classes */}
      <div className="classes-header">
        <div className="section-title" style={{padding: 0, margin: 0}}>Today's Classes</div>
        <a href="#" className="view-all">View Timetable &gt;</a>
      </div>
      <div className="classes-list">
        <div className="class-item">
          <div className="class-info">
            <span className="class-num">1.</span>
            <span>Mathematics</span>
          </div>
          <div className="class-time">09:00 AM</div>
        </div>
        <div className="class-item">
          <div className="class-info">
            <span className="class-num">2.</span>
            <span>Science</span>
          </div>
          <div className="class-time">10:00 AM</div>
        </div>
        <div className="class-item">
          <div className="class-info">
            <span className="class-num">3.</span>
            <span>English</span>
          </div>
          <div className="class-time">11:30 AM</div>
        </div>
      </div>

      {/* 6. Recent Announcements */}
      <div className="section-title">Recent Announcements</div>
      <div className="announcement-card">
        <div className="announce-content">
          <div className="announce-icon">
            <Home size={24} />
          </div>
          <div className="announce-text">
            <p>Annual Sports Day on 20th May 2024</p>
            <span>15 May 2024</span>
          </div>
        </div>
        <ChevronRight size={20} color="#9ca3af" />
      </div>



      {/* 7. Bottom Navigation */}
      <div className="bottom-nav">
        <button className="nav-item active">
          <Home size={24} />
          <span>Home</span>
        </button>
        <button className="nav-item" onClick={() => onNavigate('academic')}>
          <BookOpen size={24} />
          <span>Academics</span>
        </button>
        <button className="nav-item" onClick={() => onNavigate('ai')}>
          <Bot size={24} />
          <span>Smart AI</span>
        </button>
        <button className="nav-item">
          <CalendarDays size={24} />
          <span>Calendar</span>
        </button>
        <button className="nav-item" onClick={() => onNavigate('profile')}>
          <User size={24} />
          <span>Profile</span>
        </button>
      </div>

    </div>
  );
}
