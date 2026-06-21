import React from 'react';
import { useSelector } from 'react-redux';
import { ArrowLeft, Target, TrendingUp, AlertTriangle, Lightbulb } from 'lucide-react';
import './Academic.css';

const StrengthWeakness = ({ onBack, onNavigate }) => {
  const { performance } = useSelector((state) => state.academic);

  if (!performance) {
    return (
      <div className="academic-container">
        <div className="empty-state">Analysis data pending generation.</div>
      </div>
    );
  }

  return (
    <div className="academic-container">
      <div className="academic-header">
        <button className="back-button" onClick={() => onBack()}>
          <ArrowLeft size={24} color="#1e293b" />
        </button>
        <div>
          <h1 className="page-title">AI Performance Analysis</h1>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '24px' }}>
        <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '16px', padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <TrendingUp size={20} color="#15803d" />
            <h3 style={{ margin: 0, color: '#166534', fontSize: '16px' }}>Strength Subjects</h3>
          </div>
          <div style={{ fontSize: '18px', fontWeight: '600', color: '#14532d' }}>
            {performance.strength_subject}
          </div>
        </div>

        <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '16px', padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <AlertTriangle size={20} color="#b91c1c" />
            <h3 style={{ margin: 0, color: '#991b1b', fontSize: '16px' }}>Areas to Improve</h3>
          </div>
          <div style={{ fontSize: '18px', fontWeight: '600', color: '#7f1d1d' }}>
            {performance.weak_subject}
          </div>
        </div>
      </div>

      <div className="academic-card" style={{ flexDirection: 'column', gap: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Lightbulb size={20} color="#d97706" />
          <h3 style={{ margin: 0, fontSize: '16px', color: '#1e293b' }}>Teacher's AI Insight</h3>
        </div>
        <p style={{ margin: 0, fontSize: '15px', color: '#475569', lineHeight: '1.6' }}>
          {performance.teacher_comment}
        </p>
        <div style={{ marginTop: '12px', padding: '12px', background: '#f8fafc', borderRadius: '8px', borderLeft: '4px solid #3b82f6' }}>
          <div style={{ fontSize: '12px', fontWeight: '600', color: '#3b82f6', marginBottom: '4px', textTransform: 'uppercase' }}>Action Plan</div>
          <div style={{ fontSize: '14px', color: '#334155' }}>{performance.improvement_area}</div>
        </div>
      </div>
    </div>
  );
};

export default StrengthWeakness;
