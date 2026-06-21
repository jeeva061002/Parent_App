import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchStudentProfile } from '../features/student/store/studentSlice';
import StudentSubScreens from './StudentSubScreens';
import './StudentOverview.css';
import { 
  ArrowLeft, 
  MoreHorizontal, 
  FileText, 
  CreditCard, 
  Grid,
  User,
  CalendarDays,
  Hash,
  Cake,
  Droplet,
  Phone,
  Mail,
  MapPin,
  CheckCircle,
  FileBadge,
  Download,
  Share2,
  Upload,
  ShieldCheck,
  Lock,
  Image as ImageIcon,
  ChevronRight
} from 'lucide-react';

export default function StudentOverview({ student, user, onBack, onNavigate }) {
  const [activeTab, setActiveTab] = useState('Overview');
  const [subScreen, setSubScreen] = useState(null);
  
  const dispatch = useDispatch();
  const { profile, status } = useSelector((state) => state.studentProfile);

  useEffect(() => {
    const studentId = student?.student_id || student?.id || 1;
    dispatch(fetchStudentProfile(studentId));
  }, [dispatch, student]);

  // Format date helper
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  const studentData = {
    name: profile?.name || student?.name || 'Rahul Kumar',
    classSec: profile ? `Class ${profile.class} - ${profile.section}` : 'Class 8 - A',
    rollNo: profile?.roll_no || '15',
    status: profile?.status || 'Active',
    bloodGroup: profile?.blood_group || 'B+',
    dob: profile?.dob ? formatDate(profile.dob) : '12 Aug 2011',
    contact: profile?.contact_number || '+91 98765 43210',
    admissionDate: profile?.admission_date ? formatDate(profile.admission_date) : '15 May 2024',
    admissionNo: profile?.admission_no || student?.admission_no || 'ADM/2024/0587',
    gender: profile?.gender || 'Male',
    email: profile?.email || student?.email || user?.email || 'rahul.kumar@email.com',
    address: profile?.address || '12, Park Street, Anna Nagar, Chennai - 600040',
    fatherName: profile?.father_name || 'Suresh Kumar',
    motherName: profile?.mother_name || 'Priya Kumar',
    nationality: profile?.nationality || 'Indian',
    religion: profile?.religion || 'Hindu',
    academicYear: profile?.academic_year || '2024 - 2025',
    admissionType: profile?.admission_type || 'New Admission',
    previousSchool: profile?.previous_school || 'ABC Matric School',
    previousClass: profile?.previous_class || 'Class 7',
    remark: profile?.remark || '-',
    classTeacher: profile?.class_teacher || 'Mrs. Anitha R',
    subjectGroup: profile?.subject_group || 'CBSE',
    medium: profile?.medium || 'English',
    shift: profile?.shift || 'Day Shift',
    roomNumber: profile?.room_number || '204'
  };

  const getInitials = (name) => {
    if (!name) return '?';
    const parts = name.split(' ');
    if (parts.length > 1) return (parts[0][0] + parts[1][0]).toUpperCase();
    return name[0].toUpperCase();
  };

  if (subScreen) {
    return (
      <StudentSubScreens 
        type={subScreen} 
        onBack={() => setSubScreen(null)} 
        studentData={studentData} 
        getInitials={getInitials} 
      />
    );
  }

  return (
    <div className="student-overview-container slide-in">
      {/* Header */}
      <div className="so-header">
        <button className="icon-btn" onClick={onBack}>
          <ArrowLeft size={24} color="#fff" />
        </button>
        <h2>Student Overview</h2>
        <button className="icon-btn">
          <MoreHorizontal size={24} color="#fff" />
        </button>
      </div>

      {/* Main Content Area - overlaps header */}
      <div className="so-content">
        
        {/* Profile Summary Card */}
        <div className="so-summary-card">
          <div className="so-profile-header">
            <div className="so-avatar">
              {getInitials(studentData.name)}
            </div>
            <div className="so-profile-info">
              <h3>{studentData.name}</h3>
              <p>{studentData.classSec}</p>
              <p>Roll No: {studentData.rollNo}</p>
            </div>
            <div className="so-status">
              <span className="status-badge"><CheckCircle size={12} style={{marginRight: '4px'}}/> {studentData.status}</span>
            </div>
          </div>

          <div className="so-quick-stats">
            <div className="so-stat-item">
              <Droplet size={18} color="#ef4444" />
              <div>
                <h4>{studentData.bloodGroup}</h4>
                <span>Blood Group</span>
              </div>
            </div>
            <div className="so-stat-item">
              <Cake size={18} color="#8b5cf6" />
              <div>
                <h4>{studentData.dob}</h4>
                <span>Date of Birth</span>
              </div>
            </div>
            <div className="so-stat-item">
              <Phone size={18} color="#3b82f6" />
              <div>
                <h4>98765 43210</h4>
                <span>Contact No.</span>
              </div>
            </div>
            <div className="so-stat-item">
              <CalendarDays size={18} color="#10b981" />
              <div>
                <h4>{studentData.admissionDate}</h4>
                <span>Admission Date</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="so-tabs">
          <button className={`so-tab ${activeTab === 'Overview' ? 'active' : ''}`} onClick={() => setActiveTab('Overview')}>
            <Grid size={20} />
            <span>Overview</span>
          </button>
          <button className={`so-tab ${activeTab === 'Documents' ? 'active' : ''}`} onClick={() => setActiveTab('Documents')}>
            <FileText size={20} />
            <span>Documents</span>
          </button>
          <button className={`so-tab ${activeTab === 'ID Card' ? 'active' : ''}`} onClick={() => setActiveTab('ID Card')}>
            <CreditCard size={20} />
            <span>ID Card</span>
          </button>
          <button className={`so-tab ${activeTab === 'More' ? 'active' : ''}`} onClick={() => setActiveTab('More')}>
            <MoreHorizontal size={20} />
            <span>More</span>
          </button>
        </div>

        {/* Student Information List */}
        {activeTab === 'Overview' && (
          <div className="so-info-section">
            <h3 className="section-title">Student Information</h3>
            <div className="so-info-list">
              
              <div className="so-info-row">
                <div className="so-info-label">
                  <FileText size={18} color="#6366f1" />
                  <span>Admission No.</span>
                </div>
                <div className="so-info-value">{studentData.admissionNo}</div>
              </div>

              <div className="so-info-row">
                <div className="so-info-label">
                  <CalendarDays size={18} color="#6366f1" />
                  <span>Admission Date</span>
                </div>
                <div className="so-info-value">{studentData.admissionDate}</div>
              </div>

              <div className="so-info-row">
                <div className="so-info-label">
                  <User size={18} color="#6366f1" />
                  <span>Class & Section</span>
                </div>
                <div className="so-info-value">{studentData.classSec}</div>
              </div>

              <div className="so-info-row">
                <div className="so-info-label">
                  <Hash size={18} color="#6366f1" />
                  <span>Roll Number</span>
                </div>
                <div className="so-info-value">{studentData.rollNo}</div>
              </div>

              <div className="so-info-row">
                <div className="so-info-label">
                  <Cake size={18} color="#6366f1" />
                  <span>Date of Birth</span>
                </div>
                <div className="so-info-value">{studentData.dob}</div>
              </div>

              <div className="so-info-row">
                <div className="so-info-label">
                  <User size={18} color="#6366f1" />
                  <span>Gender</span>
                </div>
                <div className="so-info-value">{studentData.gender}</div>
              </div>

              <div className="so-info-row">
                <div className="so-info-label">
                  <Droplet size={18} color="#6366f1" />
                  <span>Blood Group</span>
                </div>
                <div className="so-info-value">{studentData.bloodGroup}</div>
              </div>

              <div className="so-info-row">
                <div className="so-info-label">
                  <Phone size={18} color="#6366f1" />
                  <span>Contact Number</span>
                </div>
                <div className="so-info-value">{studentData.contact}</div>
              </div>

              <div className="so-info-row">
                <div className="so-info-label">
                  <Mail size={18} color="#6366f1" />
                  <span>Email</span>
                </div>
                <div className="so-info-value">{studentData.email}</div>
              </div>

              <div className="so-info-row" style={{ borderBottom: 'none' }}>
                <div className="so-info-label" style={{ alignItems: 'flex-start' }}>
                  <MapPin size={18} color="#6366f1" style={{ marginTop: '2px' }} />
                  <span>Address</span>
                </div>
                <div className="so-info-value" style={{ textAlign: 'right' }}>{studentData.address}</div>
              </div>

            </div>
          </div>
        )}

        {/* Documents Tab */}
        {activeTab === 'Documents' && (
          <div className="so-documents-section slide-in">
            <div className="docs-banner">
              <ShieldCheck size={32} color="#4f46e5" />
              <h3>Safe, Secure & Smart</h3>
              <p>All student information is encrypted and stored securely. Access only what you need, when you need it.</p>
            </div>

            <div className="docs-list">
              <div className="doc-item">
                <div className="doc-icon"><FileText size={20} color="#10b981" /></div>
                <div className="doc-info">
                  <h4>Birth Certificate</h4>
                  <span>PDF • 1.2 MB</span>
                </div>
                <ChevronRight size={18} color="#9ca3af" />
              </div>
              <div className="doc-item">
                <div className="doc-icon"><FileText size={20} color="#10b981" /></div>
                <div className="doc-info">
                  <h4>Aadhaar Card</h4>
                  <span>PDF • 0.8 MB</span>
                </div>
                <ChevronRight size={18} color="#9ca3af" />
              </div>
              <div className="doc-item">
                <div className="doc-icon"><FileText size={20} color="#3b82f6" /></div>
                <div className="doc-info">
                  <h4>Transfer Certificate</h4>
                  <span>PDF • 1.5 MB</span>
                </div>
                <ChevronRight size={18} color="#9ca3af" />
              </div>
              <div className="doc-item">
                <div className="doc-icon"><FileText size={20} color="#ef4444" /></div>
                <div className="doc-info">
                  <h4>Report Card (Term 1)</h4>
                  <span>PDF • 2.1 MB</span>
                </div>
                <ChevronRight size={18} color="#9ca3af" />
              </div>
              <div className="doc-item">
                <div className="doc-icon"><ImageIcon size={20} color="#8b5cf6" /></div>
                <div className="doc-info">
                  <h4>Passport Size Photo</h4>
                  <span>JPG • 0.8 MB</span>
                </div>
                <ChevronRight size={18} color="#9ca3af" />
              </div>
            </div>

            <button className="primary-btn mt-4" style={{width: '100%'}}>
              <Upload size={18} style={{marginRight: '8px'}} />
              Upload Document
            </button>
            
            <div className="secure-footer">
               <div className="secure-item"><CheckCircle size={14} color="#4f46e5"/> 100% Secure</div>
               <div className="secure-item"><CheckCircle size={14} color="#4f46e5"/> Easy Access</div>
               <div className="secure-item"><CheckCircle size={14} color="#4f46e5"/> Always Updated</div>
            </div>
          </div>
        )}

        {/* ID Card Tab */}
        {activeTab === 'ID Card' && (
          <div className="so-idcard-section slide-in">
            <div className="id-card-wrapper">
              <div className="id-card">
                <div className="id-header">
                  <div className="school-logo-placeholder"></div>
                  <div className="school-details">
                    <h4>Greenwood High School</h4>
                    <p>Anna Nagar, Chennai - 600040</p>
                  </div>
                </div>
                <div className="id-body">
                  <div className="id-photo">
                    {getInitials(studentData.name)}
                  </div>
                  <h3>{studentData.name}</h3>
                  <p className="id-class">{studentData.classSec}</p>
                  <p className="id-roll">Roll No: {studentData.rollNo}</p>
                  <p className="id-adm">{studentData.admissionNo}</p>
                  
                  <div className="id-barcode">
                    {/* Simulated barcode */}
                    <div className="barcode-lines"></div>
                  </div>
                  <div className="id-signature">
                    <span>Principal</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="id-actions">
              <button className="primary-btn" style={{width: '100%', marginBottom: '10px'}}>
                <Download size={18} style={{marginRight: '8px'}} /> Download ID Card
              </button>
              <button className="outline-btn" style={{width: '100%'}}>
                <Share2 size={18} style={{marginRight: '8px'}} /> Share ID Card
              </button>
            </div>
          </div>
        )}

        {/* More Tab */}
        {activeTab === 'More' && (
          <div className="so-more-section slide-in">
            <div className="so-info-section">
              <div className="so-info-list">
                <div className="so-info-row" style={{cursor: 'pointer'}} onClick={() => setSubScreen('profile')}>
                  <div className="so-info-label"><User size={18} color="#4f46e5" /> Student Profile</div>
                  <ChevronRight size={18} color="#9ca3af" />
                </div>
                <div className="so-info-row" style={{cursor: 'pointer'}} onClick={() => setSubScreen('admission')}>
                  <div className="so-info-label"><FileText size={18} color="#4f46e5" /> Admission Details</div>
                  <ChevronRight size={18} color="#9ca3af" />
                </div>
                <div className="so-info-row" style={{cursor: 'pointer'}} onClick={() => setSubScreen('class')}>
                  <div className="so-info-label"><Grid size={18} color="#4f46e5" /> Class & Section</div>
                  <ChevronRight size={18} color="#9ca3af" />
                </div>
                <div className="so-info-row" style={{cursor: 'pointer'}} onClick={() => setSubScreen('roll')}>
                  <div className="so-info-label"><Hash size={18} color="#4f46e5" /> Roll Number</div>
                  <ChevronRight size={18} color="#9ca3af" />
                </div>
                <div className="so-info-row" style={{cursor: 'pointer'}} onClick={() => setSubScreen('dob')}>
                  <div className="so-info-label"><Cake size={18} color="#4f46e5" /> Date of Birth</div>
                  <ChevronRight size={18} color="#9ca3af" />
                </div>
                <div className="so-info-row" style={{cursor: 'pointer'}} onClick={() => setSubScreen('contact')}>
                  <div className="so-info-label"><Phone size={18} color="#4f46e5" /> Contact Info</div>
                  <ChevronRight size={18} color="#9ca3af" />
                </div>
                <div className="so-info-row" style={{cursor: 'pointer', borderBottom: 'none'}} onClick={() => setSubScreen('blood')}>
                  <div className="so-info-label"><Droplet size={18} color="#4f46e5" /> Blood Group</div>
                  <ChevronRight size={18} color="#9ca3af" />
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
