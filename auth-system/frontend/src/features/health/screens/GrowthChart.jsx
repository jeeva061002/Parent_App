import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { ArrowLeft, Download } from 'lucide-react';
import '../styles/Health.css';

export default function GrowthChart({ onBack }) {
  const { data, status } = useSelector((state) => state.health);
  const [tab, setTab] = useState('BMI');

  if (status !== 'succeeded' || !data) {
    return <div className="health-page slide-in">Loading...</div>;
  }

  const { growth } = data;

  return (
    <div className="health-page slide-in">
      <div className="health-header">
        <button className="back-btn" onClick={onBack}>
          <ArrowLeft size={24} />
        </button>
        <div className="header-title">Growth (BM / Height / Weight)</div>
        <div style={{ width: 40 }} />
      </div>

      <div className="tab-container">
        <button className={`tab-btn ${tab === 'BMI' ? 'active' : ''}`} onClick={() => setTab('BMI')} style={{ backgroundColor: tab === 'BMI' ? '#be185d' : 'transparent', color: tab === 'BMI' ? 'white' : '#64748b' }}>BMI</button>
        <button className={`tab-btn ${tab === 'Height' ? 'active' : ''}`} onClick={() => setTab('Height')}>Height</button>
        <button className={`tab-btn ${tab === 'Weight' ? 'active' : ''}`} onClick={() => setTab('Weight')}>Weight</button>
      </div>

      <div className="info-list" style={{ padding: '24px 16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
          <span className="info-label">Current BMI</span>
          <span className="info-value normal">{growth.bmiStatus}</span>
        </div>
        <div style={{ fontSize: '32px', fontWeight: '700', marginBottom: '4px' }}>
          {growth.currentBMI}
        </div>
        <div style={{ fontSize: '14px', color: '#6b7280', marginBottom: '24px' }}>
          Healthy BMI
        </div>

        {/* Mock Chart */}
        <div style={{ height: '150px', position: 'relative', borderBottom: '1px solid #e5e7eb', borderLeft: '1px solid #e5e7eb', marginBottom: '24px' }}>
           <svg width="100%" height="100%" viewBox="0 0 300 100" preserveAspectRatio="none">
             <polyline 
               fill="none" 
               stroke="#3b82f6" 
               strokeWidth="2" 
               points="10,80 80,60 150,40 220,10" 
             />
             <circle cx="10" cy="80" r="4" fill="white" stroke="#3b82f6" strokeWidth="2" />
             <circle cx="80" cy="60" r="4" fill="white" stroke="#3b82f6" strokeWidth="2" />
             <circle cx="150" cy="40" r="4" fill="white" stroke="#3b82f6" strokeWidth="2" />
             <circle cx="220" cy="10" r="4" fill="white" stroke="#3b82f6" strokeWidth="2" />
             
             {/* Text labels for points */}
             <text x="10" y="70" fontSize="10" fill="#6b7280">16.2</text>
             <text x="80" y="50" fontSize="10" fill="#6b7280">17.1</text>
             <text x="150" y="30" fontSize="10" fill="#6b7280">17.8</text>
             <text x="220" y="0" fontSize="10" fill="#6b7280">18.6</text>
           </svg>
           <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px', fontSize: '10px', color: '#9ca3af' }}>
             <span>May 23</span>
             <span>Aug 23</span>
             <span>Nov 23</span>
             <span>May 24</span>
           </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
          <span style={{ fontSize: '14px', color: '#4b5563' }}>Healthy BMI Range</span>
          <span style={{ fontSize: '14px', fontWeight: '600' }}>{growth.healthyRange}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ fontSize: '14px', color: '#4b5563' }}>Last Updated</span>
          <span style={{ fontSize: '14px', fontWeight: '600' }}>{growth.lastUpdated}</span>
        </div>
      </div>

      <button className="action-btn" style={{ background: '#f8fafc', color: '#8b5cf6', borderColor: '#ddd6fe' }}>
        <Download size={20} />
        View Growth Chart
      </button>
    </div>
  );
}
