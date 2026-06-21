import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { ArrowLeft } from 'lucide-react';
import './Progress.css';

const SubjectPerformance = ({ onBack }) => {
  const { subjectPerformance } = useSelector((state) => state.progress);
  const [activeTerm, setActiveTerm] = useState('Term 1');

  // Group by term
  const grouped = subjectPerformance.reduce((acc, curr) => {
    if (!acc[curr.term]) acc[curr.term] = [];
    acc[curr.term].push(curr);
    return acc;
  }, {});

  const terms = Object.keys(grouped);
  const currentData = grouped[activeTerm] || [];

  const getStatusColor = (status) => {
    switch(status) {
      case 'Excellent': return '#166534';
      case 'Good': return '#1d4ed8';
      case 'Average': return '#854d0e';
      default: return '#991b1b';
    }
  };

  const getStatusBg = (status) => {
    switch(status) {
      case 'Excellent': return '#dcfce7';
      case 'Good': return '#dbeafe';
      case 'Average': return '#fef9c3';
      default: return '#fee2e2';
    }
  };

  return (
    <div className="progress-container">
      <div className="progress-header">
        <button className="back-button" onClick={onBack} style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: '8px' }}>
          <ArrowLeft size={24} color="#1e293b" />
        </button>
        <div>
          <h1 className="page-title">Subject Performance</h1>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '12px', marginBottom: '24px', overflowX: 'auto', paddingBottom: '8px' }}>
        {terms.map(term => (
          <button 
            key={term}
            onClick={() => setActiveTerm(term)}
            style={{
              padding: '10px 20px',
              borderRadius: '20px',
              border: 'none',
              background: activeTerm === term ? '#1e293b' : 'white',
              color: activeTerm === term ? 'white' : '#64748b',
              fontWeight: '600',
              cursor: 'pointer',
              whiteSpace: 'nowrap'
            }}
          >
            {term}
          </button>
        ))}
      </div>

      <div className="list-container">
        {currentData.length === 0 ? (
          <div className="empty-state">No performance data for {activeTerm}.</div>
        ) : (
          currentData.map(subject => (
            <div className="list-item" key={subject.id} style={{ alignItems: 'flex-start' }}>
              <div>
                <div className="item-title">{subject.subject_name}</div>
                <div style={{ 
                  display: 'inline-block', 
                  marginTop: '8px', 
                  padding: '4px 12px', 
                  borderRadius: '16px', 
                  fontSize: '12px', 
                  fontWeight: '600',
                  color: getStatusColor(subject.performance_status),
                  background: getStatusBg(subject.performance_status)
                }}>
                  {subject.performance_status}
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '20px', fontWeight: '700', color: '#1e293b' }}>{subject.marks}</div>
                <div style={{ fontSize: '13px', color: '#64748b', marginTop: '4px' }}>Grade: {subject.grade}</div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default SubjectPerformance;
