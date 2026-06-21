import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { ArrowLeft, Bell, Search, Activity, HeartPulse } from 'lucide-react';
import '../styles/Health.css';

export default function HealthAlerts({ onBack }) {
  const { data, status } = useSelector((state) => state.health);
  const [tab, setTab] = useState('All');

  if (status !== 'succeeded' || !data) {
    return <div className="health-page slide-in">Loading...</div>;
  }

  const { alerts } = data;

  return (
    <div className="health-page slide-in">
      <div className="health-header">
        <button className="back-btn" onClick={onBack}>
          <ArrowLeft size={24} />
        </button>
        <div className="header-title">Health Alerts</div>
        <div style={{ width: 40 }} />
      </div>

      {alerts.upcoming.length > 0 && (
        <div className="status-card" style={{ background: '#fffbeb', color: '#b45309', border: '1px solid #fde68a' }}>
          <div>
            <Bell size={48} color="#f59e0b" />
          </div>
          <div style={{ flex: 1, marginLeft: '16px' }}>
            <div className="status-title" style={{ color: '#f59e0b' }}>Upcoming Alert</div>
            <div className="status-value" style={{ color: '#b45309', fontSize: '18px' }}>{alerts.upcoming[1].title}</div>
            <div className="status-sub" style={{ color: '#b45309' }}>{alerts.upcoming[1].date}</div>
          </div>
        </div>
      )}

      <div className="tab-container">
        <button className={`tab-btn ${tab === 'All' ? 'active' : ''}`} onClick={() => setTab('All')} style={{ backgroundColor: tab === 'All' ? '#be185d' : 'transparent', color: tab === 'All' ? 'white' : '#64748b' }}>All</button>
        <button className={`tab-btn ${tab === 'Upcoming' ? 'active' : ''}`} onClick={() => setTab('Upcoming')}>Upcoming</button>
        <button className={`tab-btn ${tab === 'Past' ? 'active' : ''}`} onClick={() => setTab('Past')}>Past</button>
      </div>

      <div className="history-list">
        {alerts.upcoming.map((alert, idx) => (
          <div className="history-item" key={idx}>
            <div className="history-icon-wrapper">
              <div className="history-icon" style={{ background: alert.type === 'vaccine' ? '#fff7ed' : '#ecfdf5', color: alert.type === 'vaccine' ? '#f97316' : '#10b981' }}>
                {alert.type === 'vaccine' ? <Bell size={16} /> : <Activity size={16} />}
              </div>
              {idx < alerts.upcoming.length - 1 && <div className="history-line" />}
            </div>
            <div className="history-content">
              <div className="history-title">{alert.title}</div>
              <div className="history-date">{alert.date}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{marginTop: '24px'}}>
        <button className="action-btn" style={{ color: '#8b5cf6' }}>
          <Search size={20} />
          View All Alerts
        </button>
      </div>
    </div>
  );
}
