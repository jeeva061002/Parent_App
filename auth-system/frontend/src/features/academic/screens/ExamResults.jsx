import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchAcademicData } from '../store/academicSlice';
import { 
  ArrowLeft, CheckCircle, Calendar, Download, Bell, 
  FileText, Award, Target, BarChart2, ChevronRight 
} from 'lucide-react';
import ExamTimetable from './ExamTimetable';
import AdmitCard from './AdmitCard';
import AcademicAlerts from './AcademicAlerts';
import RankPosition from './RankPosition';
import SubjectMarks from './SubjectMarks';
import PerformanceGraph from './PerformanceGraph';
import './Academic.css';
import '../../attendance/components/Attendance.css';

const ExamResults = ({ onBack, onNavigate }) => {
  const [subpage, setSubpage] = useState('menu');
  const dispatch = useDispatch();
  const { exams, marks, performance, rankHistory, isLoading } = useSelector((state) => state.academic);
  
  const [activeTab, setActiveTab] = useState('');

  useEffect(() => {
    if (exams.length === 0) {
      dispatch(fetchAcademicData(1));
    } else if (!activeTab) {
      setActiveTab(exams[0].exam_name);
    }
  }, [dispatch, exams, activeTab]);

  const filteredMarks = marks.filter(m => m.exam_name === activeTab);
  const totalObtained = filteredMarks.reduce((sum, m) => sum + m.obtained_marks, 0);
  const totalMax = filteredMarks.reduce((sum, m) => sum + m.max_marks, 0);
  const examPercentage = totalMax > 0 ? ((totalObtained / totalMax) * 100).toFixed(1) : 0;
  
  const latestRank = rankHistory.length > 0 ? rankHistory[0].class_rank : 'N/A';
  const latestGrade = rankHistory.length > 0 ? rankHistory[0].percentage >= 90 ? 'A+' : rankHistory[0].percentage >= 80 ? 'A' : 'B+' : 'N/A';

  return (
    <div className="academic-screen slide-in">
      {/* Dynamic Header */}
      <div className="exam-header">
        <button 
          className="exam-back-btn" 
          onClick={() => subpage === 'menu' ? onBack() : setSubpage('menu')}
        >
          <ArrowLeft size={20} />
        </button>
        <h1>
          {subpage === 'menu' ? 'Exam & Results' : 
           subpage === 'schedule' ? 'Exam Schedule' : 
           subpage === 'admit-card' ? 'Admit Card Download' : 
           subpage === 'declaration' ? 'Result Declaration' :
           subpage === 'instant-result' ? 'Instant Result' :
           subpage === 'rank-grade' ? 'Rank & Grade' :
           subpage === 'subject-perf' ? 'Subject Performance' :
           'Performance Graph'}
        </h1>
      </div>

      {subpage === 'menu' && (
        <div style={{ padding: '16px' }}>
          {/* Top Summary Card */}
          <div className="summary-card" style={{ 
            background: 'linear-gradient(135deg, #4f46e5, #3730a3)', 
            borderRadius: '16px', 
            padding: '20px',
            color: 'white',
            display: 'flex',
            justifyContent: 'space-between',
            boxShadow: '0 4px 15px rgba(79, 70, 229, 0.3)',
            marginBottom: '24px'
          }}>
            <div style={{ textAlign: 'center', flex: 1, cursor: 'pointer' }} onClick={() => setSubpage('instant-result')}>
              <div style={{ fontSize: '13px', opacity: 0.9, marginBottom: '6px' }}>Overall Score</div>
              <div style={{ fontSize: '18px', fontWeight: 'bold' }}>
                {examPercentage}%
              </div>
            </div>
            <div style={{ width: '1px', background: 'rgba(255,255,255,0.2)' }}></div>
            <div style={{ textAlign: 'center', flex: 1, cursor: 'pointer' }} onClick={() => setSubpage('rank-grade')}>
              <div style={{ fontSize: '13px', opacity: 0.9, marginBottom: '6px' }}>Class Rank</div>
              <div style={{ fontSize: '18px', fontWeight: 'bold' }}>
                #{latestRank}
              </div>
            </div>
            <div style={{ width: '1px', background: 'rgba(255,255,255,0.2)' }}></div>
            <div style={{ textAlign: 'center', flex: 1, cursor: 'pointer' }}>
              <div style={{ fontSize: '13px', opacity: 0.9, marginBottom: '6px' }}>Grade</div>
              <div style={{ fontSize: '18px', fontWeight: 'bold' }}>
                {latestGrade}
              </div>
            </div>
          </div>

          <div className="menu-list-container">
            {/* Group 1: Exam Info */}
            <div className="menu-list-group">
              <h4 className="menu-group-title">Exam Information</h4>
              <button className="menu-list-item" onClick={() => setSubpage('schedule')}>
                <div className="menu-item-icon bg-indigo"><Calendar size={20} /></div>
                <div className="menu-item-content">
                  <span className="menu-item-title">Exam Schedule</span>
                  <span className="menu-item-desc">View upcoming timetables</span>
                </div>
                <ChevronRight size={18} className="menu-item-arrow" />
              </button>
              
              <button className="menu-list-item" onClick={() => setSubpage('admit-card')}>
                <div className="menu-item-icon bg-red"><Download size={20} /></div>
                <div className="menu-item-content">
                  <span className="menu-item-title">Admit Card Download</span>
                  <span className="menu-item-desc">Get your hall ticket PDF</span>
                </div>
                <ChevronRight size={18} className="menu-item-arrow" />
              </button>

              <button className="menu-list-item" onClick={() => setSubpage('declaration')}>
                <div className="menu-item-icon bg-green"><Bell size={20} /></div>
                <div className="menu-item-content">
                  <span className="menu-item-title">Result Declaration</span>
                  <span className="menu-item-desc">Check publication status</span>
                </div>
                <ChevronRight size={18} className="menu-item-arrow" />
              </button>
            </div>

            {/* Group 2: Results & Analytics */}
            <div className="menu-list-group">
              <h4 className="menu-group-title">Results & Analytics</h4>
              <button className="menu-list-item" onClick={() => setSubpage('instant-result')}>
                <div className="menu-item-icon bg-orange"><FileText size={20} /></div>
                <div className="menu-item-content">
                  <span className="menu-item-title">Instant Result</span>
                  <span className="menu-item-desc">View total marks and grades</span>
                </div>
                <ChevronRight size={18} className="menu-item-arrow" />
              </button>

              <button className="menu-list-item" onClick={() => setSubpage('rank-grade')}>
                <div className="menu-item-icon bg-purple"><Award size={20} /></div>
                <div className="menu-item-content">
                  <span className="menu-item-title">Rank & Grade</span>
                  <span className="menu-item-desc">Class rank and GPA standing</span>
                </div>
                <ChevronRight size={18} className="menu-item-arrow" />
              </button>

              <button className="menu-list-item" onClick={() => setSubpage('subject-perf')}>
                <div className="menu-item-icon bg-blue"><Target size={20} /></div>
                <div className="menu-item-content">
                  <span className="menu-item-title">Subject Performance</span>
                  <span className="menu-item-desc">Detailed subject-wise breakdown</span>
                </div>
                <ChevronRight size={18} className="menu-item-arrow" />
              </button>

              <button className="menu-list-item" onClick={() => setSubpage('graph')}>
                <div className="menu-item-icon bg-teal"><BarChart2 size={20} /></div>
                <div className="menu-item-content">
                  <span className="menu-item-title">Performance Graph</span>
                  <span className="menu-item-desc">Visualize academic trends</span>
                </div>
                <ChevronRight size={18} className="menu-item-arrow" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Subpage Rendering */}
      {subpage !== 'menu' && (
        <div className="inline-subpage">
          {subpage === 'schedule' && <ExamTimetable onBack={() => setSubpage('menu')} />}
          {subpage === 'admit-card' && <AdmitCard onBack={() => setSubpage('menu')} />}
          {subpage === 'declaration' && <AcademicAlerts onBack={() => setSubpage('menu')} />}
          {subpage === 'rank-grade' && <RankPosition onBack={() => setSubpage('menu')} />}
          {subpage === 'subject-perf' && <SubjectMarks onBack={() => setSubpage('menu')} />}
          {subpage === 'graph' && <PerformanceGraph onBack={() => setSubpage('menu')} />}
          
          {subpage === 'instant-result' && (
            <div style={{ padding: '16px' }}>
              <div className="tabs-container">
                {exams.map(exam => (
                  <button 
                    key={exam.exam_id} 
                    className={`tab-button ${activeTab === exam.exam_name ? 'active' : ''}`}
                    onClick={() => setActiveTab(exam.exam_name)}
                  >
                    {exam.exam_name}
                  </button>
                ))}
              </div>

              {filteredMarks.length === 0 ? (
                <div className="empty-state">Results pending or not published for {activeTab}.</div>
              ) : (
                <>
                  <div style={{ background: '#f8fafc', borderRadius: '12px', padding: '16px', marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid #e2e8f0' }}>
                    <div>
                      <div style={{ fontSize: '13px', color: '#64748b' }}>Overall Score</div>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#1e293b' }}>{totalObtained} <span style={{fontSize: '16px', color: '#94a3b8'}}>/ {totalMax}</span></div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '13px', color: '#64748b' }}>Percentage</div>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#3b82f6' }}>{examPercentage}%</div>
                    </div>
                  </div>

                  <div className="list-container">
                    {filteredMarks.map((m) => (
                      <div className="list-item" key={m.mark_id}>
                        <div className="item-main">
                          <div className="item-title">{m.subject_name}</div>
                          <div className="item-subtitle" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <CheckCircle size={14} color="#22c55e" /> {m.remarks}
                          </div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <div style={{ fontSize: '16px', fontWeight: '600', color: '#1e293b' }}>{m.obtained_marks}</div>
                          <div style={{ fontSize: '12px', color: '#64748b' }}>Grade {m.grade}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ExamResults;
