import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchHealthData } from '../store/healthSlice';
import { 
  ArrowLeft, 
  Bell, 
  Heart,
  FileText,
  Activity,
  ClipboardList,
  UserCheck,
  ShieldAlert,
  PhoneCall,
  Lock,
  RefreshCcw,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import '../styles/Health.css';

export default function HealthDashboard({ onBack, onNavigate, studentId }) {
  const dispatch = useDispatch();
  const { data, status } = useSelector((state) => state.health);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchHealthData(studentId));
    }
  }, [status, dispatch, studentId]);

  return (
    <div className="health-page slide-in">
      {/* Header */}
      <div className="health-header">
        <button className="back-btn" onClick={onBack}>
          <ArrowLeft size={24} />
        </button>
        <div className="header-title">Health & Wellness</div>
        <button className="notification-btn" onClick={() => onNavigate('health-alerts')}>
          <Bell size={24} />
        </button>
      </div>

      {/* Profile Card */}
      <div className="profile-card">
        <div className="profile-avatar">
          {/* Mock Initials */}
          RK
        </div>
        <div className="profile-info">
          <h2>Ravi Kumar</h2>
          <p>Class 5 - A | Roll No: 15</p>
          <p>DOB: 15 May 2014 | Age: 10 Yrs</p>
        </div>
      </div>

      {/* Grid */}
      <div className="health-grid">
        <div className="health-card" onClick={() => onNavigate('health-records')}>
          <div className="card-icon icon-pink">
            <FileText size={24} />
          </div>
          <div className="card-title">
            Health Records
            <ChevronRight size={16} color="#9ca3af" />
          </div>
        </div>

        <div className="health-card" onClick={() => onNavigate('health-vaccinations')}>
          <div className="card-icon icon-green">
            <Activity size={24} />
          </div>
          <div className="card-title">
            Vaccination Details
            <ChevronRight size={16} color="#9ca3af" />
          </div>
        </div>

        <div className="health-card" onClick={() => onNavigate('health-medical-history')}>
          <div className="card-icon icon-blue">
            <ClipboardList size={24} />
          </div>
          <div className="card-title">
            Medical History
            <ChevronRight size={16} color="#9ca3af" />
          </div>
        </div>

        <div className="health-card" onClick={() => onNavigate('health-checkup-reports')}>
          <div className="card-icon icon-purple">
            <UserCheck size={24} />
          </div>
          <div className="card-title">
            Health Checkup Reports
            <ChevronRight size={16} color="#9ca3af" />
          </div>
        </div>

        <div className="health-card" onClick={() => onNavigate('health-growth')}>
          <div className="card-icon icon-orange">
            <Heart size={24} />
          </div>
          <div className="card-title">
            BM / Height / Weight
            <ChevronRight size={16} color="#9ca3af" />
          </div>
        </div>

        <div className="health-card" onClick={() => onNavigate('health-alerts')}>
          <div className="card-icon icon-red">
            <ShieldAlert size={24} />
          </div>
          <div className="card-title">
            Health Alerts
            <ChevronRight size={16} color="#9ca3af" />
          </div>
        </div>
      </div>

      {/* Emergency Contact */}
      <div className="health-card" style={{ marginBottom: '24px' }} onClick={() => onNavigate('health-emergency')}>
        <div className="card-icon icon-red">
          <PhoneCall size={24} />
        </div>
        <div className="card-title">
          Emergency Contact
          <ChevronRight size={16} color="#9ca3af" />
        </div>
      </div>

      {/* Secured Illustration */}
      <div className="secured-card">
        <div className="secured-icon">
          <Heart size={24} color="white" />
        </div>
        <h2>Health Secured</h2>
        <p>Your child's health information is safe and private.</p>
        <div className="secured-features">
          <div className="feature-item">
            <Lock size={20} />
            Secure Data
          </div>
          <div className="feature-item">
            <RefreshCcw size={20} />
            Regular Updates
          </div>
          <div className="feature-item">
            <ShieldCheck size={20} />
            Easy Access
          </div>
        </div>
      </div>
    </div>
  );
}
