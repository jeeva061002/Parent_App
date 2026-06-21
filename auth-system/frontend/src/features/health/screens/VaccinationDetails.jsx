import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { ArrowLeft, ShieldCheck, Activity } from 'lucide-react';
import '../styles/Health.css';

export default function VaccinationDetails({ onBack }) {
  const { data, status } = useSelector((state) => state.health);
  const [tab, setTab] = useState('All');

  if (status !== 'succeeded' || !data) {
    return <div className="health-page slide-in">Loading...</div>;
  }

  const { vaccinations } = data;

  return (
    <div className="health-page slide-in">
      <div className="health-header">
        <button className="back-btn" onClick={onBack}>
          <ArrowLeft size={24} />
        </button>
        <div className="header-title">Vaccination Details</div>
        <div style={{ width: 40 }} />
      </div>

      <div className="status-card success">
        <div style={{ flex: 1 }}>
          <div className="status-title">Vaccination Status</div>
          <div className="status-value">Up to date</div>
          <div className="status-sub">All vaccinations are current</div>
        </div>
        <div>
          <ShieldCheck size={48} color="rgba(255,255,255,0.8)" />
        </div>
      </div>

      <div className="tab-container">
        <button className={`tab-btn ${tab === 'All' ? 'active' : ''}`} onClick={() => setTab('All')}>All</button>
        <button className={`tab-btn ${tab === 'Completed' ? 'active' : ''}`} onClick={() => setTab('Completed')}>Completed</button>
        <button className={`tab-btn ${tab === 'Upcoming' ? 'active' : ''}`} onClick={() => setTab('Upcoming')}>Upcoming</button>
      </div>

      <div className="history-list">
        {vaccinations.map((vac, idx) => (
          <div className="history-item" key={idx}>
            <div className="history-icon-wrapper">
              <div className="history-icon">
                <Activity size={16} />
              </div>
              {idx < vaccinations.length - 1 && <div className="history-line" />}
            </div>
            <div className="history-content" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div className="history-title">{vac.name}</div>
                <div className="history-date">{vac.date}</div>
              </div>
              <div className="info-value completed">{vac.status}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{marginTop: '24px'}}>
        <button className="action-btn">
          <Activity size={20} />
          View Full Vaccination Chart
        </button>
      </div>
    </div>
  );
}
