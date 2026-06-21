import React from 'react';
import { useSelector } from 'react-redux';
import { ArrowLeft, BookOpen } from 'lucide-react';
import './Academic.css';

const SubjectMarks = ({ onBack, onNavigate }) => {
  const { marks, studentInfo } = useSelector((state) => state.academic);

  // Group marks by exam
  const groupedMarks = marks.reduce((acc, mark) => {
    if (!acc[mark.exam_name]) {
      acc[mark.exam_name] = [];
    }
    acc[mark.exam_name].push(mark);
    return acc;
  }, {});

  const getScoreColorClass = (score, max) => {
    const percentage = (score / max) * 100;
    if (percentage >= 90) return 'excellent';
    if (percentage >= 75) return 'average';
    return 'poor';
  };

  return (
    <div className="academic-container">
      <div className="academic-header">
        <button className="back-button" onClick={() => onBack()}>
          <ArrowLeft size={24} color="#1e293b" />
        </button>
        <div>
          <h1 className="page-title">Subject-wise Marks</h1>
          <p style={{ margin: 0, color: '#64748b', fontSize: '14px' }}>
            {studentInfo ? studentInfo.name : 'Loading...'}
          </p>
        </div>
      </div>

      {Object.keys(groupedMarks).length === 0 ? (
        <div className="empty-state">No marks data available.</div>
      ) : (
        Object.entries(groupedMarks).map(([examName, examMarks]) => (
          <div key={examName} style={{ marginBottom: '32px' }}>
            <h3 style={{ fontSize: '18px', color: '#334155', marginBottom: '16px', borderBottom: '2px solid #e2e8f0', paddingBottom: '8px' }}>
              {examName}
            </h3>
            <div className="list-container">
              {examMarks.map((m) => (
                <div className="list-item" key={m.mark_id}>
                  <div className="item-main" style={{ flexDirection: 'row', alignItems: 'center', gap: '16px' }}>
                    <div className="card-icon blue" style={{ width: '40px', height: '40px' }}>
                      <BookOpen size={20} />
                    </div>
                    <div>
                      <div className="item-title">{m.subject_name}</div>
                      <div className="item-subtitle">Remarks: {m.remarks}</div>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div className={`score-badge ${getScoreColorClass(m.obtained_marks, m.max_marks)}`}>
                      {m.obtained_marks} / {m.max_marks}
                    </div>
                    <div style={{ fontSize: '12px', color: '#64748b', marginTop: '4px', fontWeight: '500' }}>
                      Grade: {m.grade}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default SubjectMarks;
