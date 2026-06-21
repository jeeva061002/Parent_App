import React, { useState } from 'react';
import { ArrowLeft, Plus, Loader2, School, User, LogOut, CheckCircle2, Phone, MapPin, Users } from 'lucide-react';
import './UserProfile.css';

export default function UserProfile({ 
  user, 
  student: activeStudent, 
  linkedStudents, 
  onBack, 
  onLogout, 
  onSwitchStudent, 
  onAddStudent 
}) {
  const [isAdding, setIsAdding] = useState(false);
  const [admissionNumber, setAdmissionNumber] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const getInitials = (name) => {
    if (!name) return '?';
    const parts = name.split(' ');
    if (parts.length > 1) return (parts[0][0] + parts[1][0]).toUpperCase();
    return name[0].toUpperCase();
  };

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    if (!admissionNumber) return;

    setIsLoading(true);
    setError('');

    try {
      const res = await fetch('http://localhost:4000/api/students/verify-admission', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ admissionNumber })
      });
      const data = await res.json();

      if (data.success) {
        onAddStudent(data.student);
        setAdmissionNumber('');
        setIsAdding(false);
      } else {
        setError(data.message || 'Invalid Admission Number.');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="user-profile-container slide-in">
      <div className="profile-header">
        <button className="back-btn" onClick={onBack}>
          <ArrowLeft size={24} />
        </button>
        <h2>Profile</h2>
      </div>

      <div className="profile-user-card">
        <div className="profile-avatar-large">
          {getInitials(user?.name || 'User')}
        </div>
        <div className="profile-user-info">
          <h3>{user?.name || 'User'}</h3>
          <p>{user?.email || 'user@example.com'}</p>
        </div>
      </div>

      <div className="section-title">Personal Details</div>
      <div className="personal-details-card">
        <div className="detail-item">
          <div className="detail-icon"><Phone size={18} /></div>
          <div className="detail-text">
            <label>Phone Number</label>
            <p>+91 98765 43210</p>
          </div>
        </div>
        <div className="detail-item">
          <div className="detail-icon"><Users size={18} /></div>
          <div className="detail-text">
            <label>Relationship</label>
            <p>Father</p>
          </div>
        </div>
        <div className="detail-item border-none">
          <div className="detail-icon"><MapPin size={18} /></div>
          <div className="detail-text">
            <label>Address</label>
            <p>123 Main Street, Bangalore</p>
          </div>
        </div>
      </div>

      <div className="section-title">Linked Students</div>
      
      <div className="students-list">
        {linkedStudents.map((stu, idx) => (
          <div 
            key={idx} 
            className={`student-item ${activeStudent?.admission_no === stu.admission_no ? 'active' : ''}`}
            onClick={() => onSwitchStudent(stu)}
          >
            <div className="student-item-avatar">
              {getInitials(stu.name)}
            </div>
            <div className="student-item-details">
              <h4>{stu.name}</h4>
              <p>Admission No: {stu.admission_no || `ADM${idx}`}</p>
            </div>
            {activeStudent?.admission_no === stu.admission_no && (
              <div className="active-badge">
                <CheckCircle2 size={20} color="#10b981" />
              </div>
            )}
          </div>
        ))}
      </div>

      {!isAdding ? (
        <button className="add-student-btn" onClick={() => setIsAdding(true)}>
          <Plus size={20} />
          <span>Add Another Student</span>
        </button>
      ) : (
        <form className="add-student-form" onSubmit={handleAddSubmit}>
          <div className="form-header">
            <School size={20} />
            <h4>Verify Student</h4>
          </div>
          <div className="test-otp-card" style={{marginTop: '15px', marginBottom: '15px'}}>
            <div className="test-otp-card-header">
              <span className="test-otp-pulse"></span>
              <strong>TEST MODE ACTIVATED</strong>
            </div>
            <p>For testing, use the following admission numbers:</p>
            <div className="test-otp-code" style={{marginBottom: '10px'}}>ADM2024089 (Rahul Kumar)</div>
            <div className="test-otp-code">ADM2024090 (Ananya Sharma)</div>
          </div>
          <div className="input-group">
            <input 
              type="text" 
              placeholder="Enter Admission Number (e.g. ADM12345)" 
              value={admissionNumber} 
              onChange={(e) => setAdmissionNumber(e.target.value)}
              required
              autoComplete="off"
            />
          </div>
          {error && <div className="error-message">{error}</div>}
          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={() => setIsAdding(false)}>Cancel</button>
            <button type="submit" className="btn-primary" disabled={isLoading || !admissionNumber}>
              {isLoading ? <Loader2 className="animate-spin" size={18} /> : 'Add Student'}
            </button>
          </div>
        </form>
      )}

      <div className="logout-section">
        <button className="logout-btn" onClick={onLogout}>
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
}
