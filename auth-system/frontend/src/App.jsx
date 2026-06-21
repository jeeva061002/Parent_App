import { useState, useEffect } from 'react';
import './App.css';
import Auth from './components/Auth';
import Otp from './components/Otp';
import Dashboard from './components/Dashboard';
import Admission from './components/Admission';
import StudentOverview from './components/StudentOverview';
import UserProfile from './components/UserProfile';
import AttendanceDashboard from './features/attendance/screens/AttendanceDashboard';
import LeaveHistory from './features/attendance/screens/LeaveHistory';
import LateHistory from './features/attendance/screens/LateHistory';
import AttendanceAlerts from './features/attendance/screens/AttendanceAlerts';
import LeaveApply from './features/attendance/screens/LeaveApply';

// Fees Module Screens
import FeesDashboard from './features/fees/screens/FeesDashboard';
import FeeBreakdown from './features/fees/screens/FeeBreakdown';
import PaymentHistory from './features/fees/screens/PaymentHistory';
import UpcomingDues from './features/fees/screens/UpcomingDues';
import PayFees from './features/fees/screens/PayFees';
import Receipts from './features/fees/screens/Receipts';
import Fines from './features/fees/screens/Fines';

// Transport Module Screens
import TransportDashboard from './features/transport/screens/TransportDashboard';
import LiveTracking from './features/transport/screens/LiveTracking';
import RouteDetails from './features/transport/screens/RouteDetails';
import BusArrivalTime from './features/transport/screens/BusArrivalTime';
import PickupDropAlerts from './features/transport/screens/PickupDropAlerts';
import GeoFenceAlerts from './features/transport/screens/GeoFenceAlerts';
import DriverInfo from './features/transport/screens/DriverInfo';
import InchargeInfo from './features/transport/screens/InchargeInfo';

// Academic imports
import AcademicDashboard from './features/academic/screens/AcademicDashboard';
import SubjectMarks from './features/academic/screens/SubjectMarks';
import ExamResults from './features/academic/screens/ExamResults';
import PerformanceGraph from './features/academic/screens/PerformanceGraph';
import RankPosition from './features/academic/screens/RankPosition';
import StrengthWeakness from './features/academic/screens/StrengthWeakness';
import TeacherRemarks from './features/academic/screens/TeacherRemarks';
import StudyMaterials from './features/academic/screens/StudyMaterials';
import ReportCard from './features/academic/screens/ReportCard';
import AcademicAlerts from './features/academic/screens/AcademicAlerts';
import ExamTimetable from './features/academic/screens/ExamTimetable';
import AdmitCard from './features/academic/screens/AdmitCard';
import Analytics from './features/academic/screens/Analytics';

// AI
import SmartAI from './features/ai/SmartAI';

// Communications feature
import CommunicationDashboard from './features/communications/CommunicationDashboard';
import ChatScreen from './features/communications/ChatScreen';
import Announcements from './features/communications/Announcements';
import Circulars from './features/communications/Circulars';
import Events from './features/communications/Events';
import Alerts from './features/communications/Alerts';

// Progress imports
import ProgressDashboard from './features/progress/screens/ProgressDashboard';
import OverallProgress from './features/progress/screens/OverallProgress';
import SubjectPerformance from './features/progress/screens/SubjectPerformance';
import StrengthsWeaknesses from './features/progress/screens/StrengthsWeaknesses';
import ImprovementAreas from './features/progress/screens/ImprovementAreas';
import ProgressRemarks from './features/progress/screens/ProgressRemarks';
import CoCurricular from './features/progress/screens/CoCurricular';
import BehaviourReport from './features/progress/screens/BehaviourReport';
import ProgressAlerts from './features/progress/screens/ProgressAlerts';

// Health & Wellness
import HealthDashboard from './features/health/screens/HealthDashboard';
import HealthRecords from './features/health/screens/HealthRecords';
import VaccinationDetails from './features/health/screens/VaccinationDetails';
import MedicalHistory from './features/health/screens/MedicalHistory';
import HealthCheckupReports from './features/health/screens/HealthCheckupReports';
import GrowthChart from './features/health/screens/GrowthChart';
import HealthAlerts from './features/health/screens/HealthAlerts';
import EmergencyContact from './features/health/screens/EmergencyContact';

function App() {
  const [screen, setScreen] = useState('auth'); // 'auth', 'otp', 'admission', 'dashboard', ...
  const [testOtp, setTestOtp] = useState('');
  const [user, setUser] = useState({ name: '', email: '' });
  const [student, setStudent] = useState(null);
  const [linkedStudents, setLinkedStudents] = useState([]);
  const [token, setToken] = useState(localStorage.getItem('token'));

  // If token exists on load, try to fetch profile
  useEffect(() => {
    if (token) {
      // In a real app, we'd verify the token via API here.
      // After login, we require admission verification.
      setScreen('admission');
    }
  }, [token]);

  const handleLoginSuccess = (name, email, otpVal) => {
    setUser({ name, email });
    setTestOtp(otpVal || '');
    setScreen('otp');
  };

  const handleOtpSuccess = (tokenData, userData) => {
    localStorage.setItem('token', tokenData);
    setToken(tokenData);
    setUser(userData || user);
    setScreen('admission');
  };

  const handleAdmissionSuccess = (studentData) => {
    setStudent(studentData);
    setLinkedStudents([studentData]);
    setScreen('dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser({ name: '', email: '' });
    setStudent(null);
    setLinkedStudents([]);
    setTestOtp('');
    setScreen('auth');
  };

  return (
    <>
      {screen === 'auth' && <Auth onSuccess={handleLoginSuccess} />}
      {screen === 'otp' && (
        <Otp 
          email={user.email} 
          name={user.name} 
          testOtp={testOtp}
          onSuccess={handleOtpSuccess} 
          onBack={() => setScreen('auth')} 
        />
      )}
      {screen === 'admission' && (
        <Admission 
          onSuccess={handleAdmissionSuccess} 
          onBack={handleLogout} 
        />
      )}
      {screen === 'dashboard' && (
        <Dashboard 
          user={user} 
          student={student}
          linkedStudents={linkedStudents}
          onSwitchStudent={(stu) => setStudent(stu)}
          onLogout={handleLogout} 
          onNavigate={(target) => setScreen(target)} 
        />
      )}
      {screen === 'profile' && (
        <UserProfile 
          user={user} 
          student={student}
          linkedStudents={linkedStudents}
          onSwitchStudent={(stu) => {
            setStudent(stu);
            setScreen('dashboard');
          }}
          onAddStudent={(stu) => {
            if (!linkedStudents.find(s => s.admission_no === stu.admission_no)) {
              setLinkedStudents([...linkedStudents, stu]);
            }
          }}
          onBack={() => setScreen('dashboard')} 
          onLogout={handleLogout} 
        />
      )}
      {screen === 'student-overview' && (
        <StudentOverview 
          user={user} 
          student={student}
          onBack={() => setScreen('dashboard')} 
          onNavigate={(target) => setScreen(target)} 
        />
      )}
      {screen === 'ai' && (
        <SmartAI 
          user={user} 
          studentId={1}
          onBack={() => setScreen('dashboard')} 
          onNavigate={(target) => setScreen(target)} 
        />
      )}
      {screen === 'attendance' && (
        <AttendanceDashboard 
          studentId={1} 
          onBack={() => setScreen('dashboard')} 
          onNavigate={(target) => setScreen(target)}
        />
      )}
      {screen === 'leaves' && (
        <LeaveHistory 
          studentId={1} 
          onBack={() => setScreen('attendance')} 
        />
      )}
      {screen === 'lates' && (
        <LateHistory 
          studentId={1} 
          onBack={() => setScreen('attendance')} 
        />
      )}
      {screen === 'leave_apply' && (
        <LeaveApply 
          studentId={1} 
          onBack={() => setScreen('attendance')} 
          onNavigate={(target) => setScreen(target)}
        />
      )}
      {screen === 'alerts' && (
        <AttendanceAlerts 
          onBack={() => setScreen('dashboard')} 
        />
      )}
      
      {/* Fees Routing */}
      {screen === 'fees' && (
        <FeesDashboard 
          onBack={() => setScreen('dashboard')} 
          onNavigate={(target) => setScreen(target)}
        />
      )}
      {screen === 'fee-breakdown' && (
        <FeeBreakdown onBack={() => setScreen('fees')} />
      )}
      {screen === 'payment-history' && (
        <PaymentHistory onBack={() => setScreen('fees')} />
      )}
      {screen === 'upcoming-dues' && (
        <UpcomingDues onBack={() => setScreen('fees')} />
      )}
      {screen === 'pay-fees' && (
        <PayFees onBack={() => setScreen('fees')} />
      )}
      {screen === 'receipts' && (
        <Receipts onBack={() => setScreen('fees')} />
      )}
      {screen === 'fines' && (
        <Fines onBack={() => setScreen('fees')} />
      )}

      {/* Transport Routing */}
      {screen === 'transport' && (
        <TransportDashboard 
          onBack={() => setScreen('dashboard')} 
          onNavigate={(target) => setScreen(target)}
        />
      )}
      {screen === 'live-tracking' && <LiveTracking onBack={() => setScreen('transport')} />}
      {screen === 'route-details' && <RouteDetails onBack={() => setScreen('transport')} />}
      {screen === 'arrival-time' && <BusArrivalTime onBack={() => setScreen('transport')} />}
      {screen === 'pickup-drop-alerts' && <PickupDropAlerts onBack={() => setScreen('transport')} />}
      {screen === 'geo-fence-alerts' && <GeoFenceAlerts onBack={() => setScreen('transport')} />}
      {screen === 'driver-info' && <DriverInfo onBack={() => setScreen('transport')} />}
      {screen === 'incharge-info' && <InchargeInfo onBack={() => setScreen('transport')} />}

      {/* Academic Routing */}
      {screen === 'academic' && (
        <AcademicDashboard 
          onBack={() => setScreen('dashboard')} 
          onNavigate={(target) => setScreen(target)}
        />
      )}
      {screen === 'academic-marks' && <SubjectMarks onBack={() => setScreen('academic')} />}
      {screen === 'academic-exams' && <ExamResults onBack={() => setScreen('dashboard')} />}
      {screen === 'academic-graph' && <PerformanceGraph onBack={() => setScreen('academic')} />}
      {screen === 'academic-rank' && <RankPosition onBack={() => setScreen('academic')} />}
      {screen === 'academic-strength' && <StrengthWeakness onBack={() => setScreen('academic')} />}
      {screen === 'academic-remarks' && <TeacherRemarks onBack={() => setScreen('academic')} />}
      {screen === 'academic-materials' && <StudyMaterials onBack={() => setScreen('academic')} />}
      {screen === 'academic-report-card' && <ReportCard onBack={() => setScreen('academic')} />}
      {screen === 'academic-alerts' && <AcademicAlerts onBack={() => setScreen('academic')} />}
      {screen === 'academic-timetable' && <ExamTimetable onBack={() => setScreen('academic')} />}
      {screen === 'academic-admit-card' && <AdmitCard onBack={() => setScreen('academic')} />}
      {screen === 'academic-analytics' && <Analytics onBack={() => setScreen('academic')} />}

      {/* Progress Routing */}
      {screen === 'progress' && (
        <ProgressDashboard 
          onBack={() => setScreen('dashboard')} 
          onNavigate={(target) => setScreen(target)}
        />
      )}
      {screen === 'progress-overall' && <OverallProgress onBack={() => setScreen('progress')} />}
      {screen === 'progress-subjects' && <SubjectPerformance onBack={() => setScreen('progress')} />}
      {screen === 'progress-strengths' && <StrengthsWeaknesses onBack={() => setScreen('progress')} />}
      {screen === 'progress-improvement' && <ImprovementAreas onBack={() => setScreen('progress')} />}
      {screen === 'progress-remarks' && <ProgressRemarks onBack={() => setScreen('progress')} />}
      {screen === 'progress-cocurricular' && <CoCurricular onBack={() => setScreen('progress')} />}
      {screen === 'progress-behaviour' && <BehaviourReport onBack={() => setScreen('progress')} />}
      {screen === 'progress-alerts' && <ProgressAlerts onBack={() => setScreen('progress')} />}

      {/* Health & Wellness Routing */}
      {screen === 'health' && (
        <HealthDashboard 
          studentId={1} 
          onBack={() => setScreen('dashboard')} 
          onNavigate={(target) => setScreen(target)} 
        />
      )}
      {screen === 'health-records' && <HealthRecords onBack={() => setScreen('health')} />}
      {screen === 'health-vaccinations' && <VaccinationDetails onBack={() => setScreen('health')} />}
      {screen === 'health-medical-history' && <MedicalHistory onBack={() => setScreen('health')} />}
      {screen === 'health-checkup-reports' && <HealthCheckupReports onBack={() => setScreen('health')} />}
      {screen === 'health-growth' && <GrowthChart onBack={() => setScreen('health')} />}
      {screen === 'health-alerts' && <HealthAlerts onBack={() => setScreen('health')} />}
      {screen === 'health-emergency' && <EmergencyContact onBack={() => setScreen('health')} />}

      {/* Communications Routing */}
      {screen === 'communications' && <CommunicationDashboard onNavigate={setScreen} onBack={() => setScreen('dashboard')} />}
      {screen === 'communications/chat-teacher' && <ChatScreen chatType="TEACHER" onBack={() => setScreen('communications')} />}
      {screen === 'communications/chat-admin' && <ChatScreen chatType="ADMIN" onBack={() => setScreen('communications')} />}
      {screen === 'communications/announcements' && <Announcements onBack={() => setScreen('communications')} />}
      {screen === 'communications/circulars' && <Circulars onBack={() => setScreen('communications')} />}
      {screen === 'communications/events' && <Events onBack={() => setScreen('communications')} />}
      {screen === 'communications/alerts' && <Alerts onBack={() => setScreen('communications')} />}
    </>
  );
}

export default App;
