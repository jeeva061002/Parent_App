import React from 'react';
import { useSelector } from 'react-redux';
import { ArrowLeft, Target, ChevronRight } from 'lucide-react';
import './Progress.css';

const ImprovementAreas = ({ onBack }) => {
  const { improvementAreas } = useSelector((state) => state.progress);

  return (
    <div className="progress-container">
      <div className="progress-header">
        <button className="back-button" onClick={onBack} style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: '8px' }}>
          <ArrowLeft size={24} color="#1e293b" />
        </button>
        <div>
          <h1 className="page-title">Action Plans</h1>
        </div>
      </div>

      <div className="list-container">
        {improvementAreas.length === 0 ? (
          <div className="empty-state">No improvement areas recommended at this time.</div>
        ) : (
          improvementAreas.map(item => (
            <div className="list-item" key={item.id} style={{ display: 'block', padding: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                <div style={{ background: '#fef3c7', padding: '8px', borderRadius: '50%' }}>
                  <Target size={20} color="#d97706" />
                </div>
                <div className="item-title" style={{ margin: 0, fontSize: '18px' }}>{item.title}</div>
              </div>
              <p style={{ color: '#475569', fontSize: '14px', lineHeight: '1.6', margin: '0 0 16px 0' }}>
                {item.description}
              </p>
              <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                <div style={{ fontSize: '12px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <ChevronRight size={14} /> Recommended Action
                </div>
                <div style={{ color: '#0f172a', fontSize: '14px', fontWeight: '500' }}>
                  {item.recommendation}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ImprovementAreas;
