import React from 'react';
import { ArrowLeft } from 'lucide-react';
import './StudentOverview.css';

export default function StudentSubScreens({ type, onBack, studentData, getInitials }) {
  
  const renderHeader = (title) => (
    <div className="sub-screen-header">
      <button className="icon-btn" onClick={onBack}>
        <ArrowLeft size={24} color="#1f2937" />
      </button>
      <h2>{title}</h2>
      <div style={{width: 24}}></div> {/* spacer for centering */}
    </div>
  );

  if (type === 'profile') {
    return (
      <div className="sub-screen slide-in">
        {renderHeader('Student Profile')}
        <div className="sub-content">
          <div className="sub-profile-card">
            <div className="so-avatar">{getInitials(studentData.name)}</div>
            <div>
              <h3>{studentData.name}</h3>
              <p>{studentData.classSec}</p>
            </div>
          </div>
          
          <div className="so-info-section">
            <div className="so-info-list">
              <div className="so-info-row"><span className="so-info-label">Full Name</span><span className="so-info-value">{studentData.name}</span></div>
              <div className="so-info-row"><span className="so-info-label">Father's Name</span><span className="so-info-value">{studentData.fatherName}</span></div>
              <div className="so-info-row"><span className="so-info-label">Mother's Name</span><span className="so-info-value">{studentData.motherName}</span></div>
              <div className="so-info-row"><span className="so-info-label">Gender</span><span className="so-info-value">{studentData.gender}</span></div>
              <div className="so-info-row"><span className="so-info-label">Date of Birth</span><span className="so-info-value">{studentData.dob}</span></div>
              <div className="so-info-row"><span className="so-info-label">Blood Group</span><span className="so-info-value">{studentData.bloodGroup}</span></div>
              <div className="so-info-row"><span className="so-info-label">Nationality</span><span className="so-info-value">{studentData.nationality}</span></div>
              <div className="so-info-row" style={{border: 'none'}}><span className="so-info-label">Religion</span><span className="so-info-value">{studentData.religion}</span></div>
            </div>
          </div>
        </div>
        <div className="sub-bottom-btn">
          <button className="primary-btn">Edit Profile</button>
        </div>
      </div>
    );
  }

  if (type === 'admission') {
    return (
      <div className="sub-screen slide-in">
        {renderHeader('Admission Details')}
        <div className="sub-content">
          <div className="so-info-section mt-4">
            <div className="so-info-list">
              <div className="so-info-row"><span className="so-info-label">Admission Number</span><span className="so-info-value">{studentData.admissionNo}</span></div>
              <div className="so-info-row"><span className="so-info-label">Admission Date</span><span className="so-info-value">{studentData.admissionDate}</span></div>
              <div className="so-info-row"><span className="so-info-label">Academic Year</span><span className="so-info-value">{studentData.academicYear}</span></div>
              <div className="so-info-row"><span className="so-info-label">Admission Type</span><span className="so-info-value">{studentData.admissionType}</span></div>
              <div className="so-info-row"><span className="so-info-label">Previous School</span><span className="so-info-value">{studentData.previousSchool}</span></div>
              <div className="so-info-row"><span className="so-info-label">Previous Class</span><span className="so-info-value">{studentData.previousClass}</span></div>
              <div className="so-info-row"><span className="so-info-label">Admission Status</span><span className="so-info-value" style={{color: '#10b981'}}>{studentData.admissionStatus}</span></div>
              <div className="so-info-row" style={{border: 'none'}}><span className="so-info-label">Remark</span><span className="so-info-value">{studentData.remark}</span></div>
            </div>
          </div>
        </div>
        <div className="sub-bottom-btn">
          <button className="primary-btn">View Admission Form</button>
        </div>
      </div>
    );
  }

  if (type === 'class') {
    return (
      <div className="sub-screen slide-in">
        {renderHeader('Class & Section')}
        <div className="sub-content">
          <div className="class-boxes mt-4">
            <div className="class-box">
              <span className="cb-label">Class</span>
              <span className="cb-val">8</span>
            </div>
            <div className="class-box">
              <span className="cb-label">Section</span>
              <span className="cb-val">A</span>
            </div>
          </div>
          <div className="so-info-section mt-4">
            <div className="so-info-list">
              <div className="so-info-row"><span className="so-info-label">Class Teacher</span><span className="so-info-value">{studentData.classTeacher}</span></div>
              <div className="so-info-row"><span className="so-info-label">Subject Group</span><span className="so-info-value">{studentData.subjectGroup}</span></div>
              <div className="so-info-row"><span className="so-info-label">Medium</span><span className="so-info-value">{studentData.medium}</span></div>
              <div className="so-info-row"><span className="so-info-label">Shift</span><span className="so-info-value">{studentData.shift}</span></div>
              <div className="so-info-row" style={{border: 'none'}}><span className="so-info-label">Room Number</span><span className="so-info-value">{studentData.roomNumber}</span></div>
            </div>
          </div>
        </div>
        <div className="sub-bottom-btn">
          <button className="primary-btn">View Timetable</button>
        </div>
      </div>
    );
  }

  if (type === 'roll') {
    return (
      <div className="sub-screen slide-in bg-white">
        {renderHeader('Roll Number')}
        <div className="sub-content center-content mt-8">
          <h1 className="giant-text">15</h1>
          <p className="subtitle-text">Your Roll Number</p>
          <div className="illustration-box mt-8">
            <div className="placeholder-illustration bg-indigo-100 rounded-xl" style={{height: 200, width: 200}}>
              {/* placeholder for illustration */}
            </div>
          </div>
          <p className="mt-8 text-center text-gray-500 max-w-xs">
            Use this roll number for all exams and school records
          </p>
        </div>
      </div>
    );
  }

  if (type === 'dob') {
    return (
      <div className="sub-screen slide-in bg-white">
        {renderHeader('Date of Birth')}
        <div className="sub-content center-content mt-8">
          <h2 className="large-text text-indigo-900">{studentData.dob}</h2>
          <p className="subtitle-text text-gray-400">Friday</p>
          
          <div className="age-box mt-8">
            <p className="text-gray-400 text-sm">Age</p>
            <p className="text-gray-700 font-medium">12 Years, 9 Months, 2 Days</p>
          </div>

          <div className="age-box mt-6">
            <p className="text-gray-400 text-sm">Next Birthday</p>
            <p className="text-gray-700 font-medium">12 Aug 2025 (In 105 days)</p>
          </div>

          <div className="illustration-box mt-8">
            <div className="cake-icon-placeholder text-6xl">🎂</div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'contact') {
    return (
      <div className="sub-screen slide-in bg-white">
        {renderHeader('Contact Info')}
        <div className="sub-content mt-4">
          <div className="so-info-section shadow-none border">
            <div className="so-info-list">
              <div className="so-info-row">
                <span className="so-info-label">Mobile Number</span>
                <span className="so-info-value">{studentData.contact}</span>
              </div>
              <div className="so-info-row">
                <span className="so-info-label">Alternate Number</span>
                <span className="so-info-value">+91 91234 56789</span>
              </div>
              <div className="so-info-row">
                <span className="so-info-label">Email Address</span>
                <span className="so-info-value">{studentData.email}</span>
              </div>
              <div className="so-info-row" style={{alignItems: 'flex-start'}}>
                <span className="so-info-label mt-1">Address</span>
                <span className="so-info-value text-right">{studentData.address}</span>
              </div>
              <div className="so-info-row" style={{border: 'none'}}>
                <span className="so-info-label">Parents WhatsApp</span>
                <span className="so-info-value text-green-500">Linked</span>
              </div>
            </div>
          </div>
        </div>
        <div className="sub-bottom-btn">
          <button className="primary-btn">Edit Contact</button>
        </div>
      </div>
    );
  }

  if (type === 'blood') {
    return (
      <div className="sub-screen slide-in bg-white">
        {renderHeader('Blood Group')}
        <div className="sub-content center-content mt-12">
          <div className="blood-drop-shape">
            <span>B+</span>
          </div>
          
          <div className="blood-info mt-8">
            <p className="text-gray-400 text-sm">Blood Group</p>
            <p className="text-xl font-bold text-gray-800">B+ Positive</p>
          </div>

          <div className="bg-indigo-50 p-4 rounded-xl mt-8 mx-4">
            <p className="text-indigo-600 text-sm text-center">
              Please keep this information updated for emergencies.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
