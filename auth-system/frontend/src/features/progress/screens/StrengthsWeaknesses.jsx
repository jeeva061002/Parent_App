import React from 'react';
import { useSelector } from 'react-redux';
import { ArrowLeft, TrendingUp, TrendingDown } from 'lucide-react';
import './Progress.css';

const StrengthsWeaknesses = ({ onBack }) => {
  const { strengths, weaknesses } = useSelector((state) => state.progress);

  return (
    <div className="progress-container">
      <div className="progress-header">
        <button className="back-button" onClick={onBack} style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: '8px' }}>
          <ArrowLeft size={24} color="#1e293b" />
        </button>
        <div>
          <h1 className="page-title">Strengths & Weaknesses</h1>
        </div>
      </div>

      <div style={{ marginBottom: '32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
          <div style={{ background: '#dcfce7', padding: '8px', borderRadius: '50%' }}>
            <TrendingUp size={24} color="#16a34a" />
          </div>
          <h2 style={{ fontSize: '20px', color: '#166534', margin: 0 }}>Core Strengths</h2>
        </div>
        <div className="list-container">
          {strengths.length === 0 ? <div className="empty-state">No strengths recorded.</div> : strengths.map(item => (
            <div className="list-item" key={item.id} style={{ display: 'block', borderLeft: '4px solid #22c55e' }}>
              <div className="item-title" style={{ color: '#166534' }}>{item.title}</div>
              <div className="item-subtitle">{item.description}</div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
          <div style={{ background: '#fee2e2', padding: '8px', borderRadius: '50%' }}>
            <TrendingDown size={24} color="#dc2626" />
          </div>
          <h2 style={{ fontSize: '20px', color: '#991b1b', margin: 0 }}>Areas of Weakness</h2>
        </div>
        <div className="list-container">
          {weaknesses.length === 0 ? <div className="empty-state">No weaknesses recorded.</div> : weaknesses.map(item => (
            <div className="list-item" key={item.id} style={{ display: 'block', borderLeft: '4px solid #ef4444' }}>
              <div className="item-title" style={{ color: '#991b1b' }}>{item.title}</div>
              <div className="item-subtitle">{item.description}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StrengthsWeaknesses;
