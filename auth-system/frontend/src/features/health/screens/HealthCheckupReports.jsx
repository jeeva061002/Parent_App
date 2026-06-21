import React from 'react';
import { useSelector } from 'react-redux';
import { ArrowLeft, FileText, Download } from 'lucide-react';
import '../styles/Health.css';

export default function HealthCheckupReports({ onBack }) {
  const { data, status } = useSelector((state) => state.health);

  if (status !== 'succeeded' || !data) {
    return <div className="health-page slide-in">Loading...</div>;
  }

  const { checkupReports } = data;

  return (
    <div className="health-page slide-in">
      <div className="health-header">
        <button className="back-btn" onClick={onBack}>
          <ArrowLeft size={24} />
        </button>
        <div className="header-title">Health Checkup Reports</div>
        <div style={{ width: 40 }} />
      </div>

      <div className="info-list" style={{ padding: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
          <span className="info-label">Latest Report</span>
          <span className="info-value normal">{checkupReports.status}</span>
        </div>
        <div style={{ fontSize: '18px', fontWeight: '700', marginBottom: '4px' }}>
          {checkupReports.latestReportDate}
        </div>
        <div style={{ fontSize: '14px', color: '#6b7280', marginBottom: '16px' }}>
          {checkupReports.type}
        </div>

        <div style={{ borderTop: '1px solid #e5e7eb', margin: '0 -16px 16px', paddingTop: '16px' }} />

        {checkupReports.details.map((detail, idx) => (
          <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
            <span style={{ fontSize: '14px', color: '#4b5563', flex: 1 }}>{detail.param}</span>
            <span style={{ fontSize: '14px', fontWeight: '600', width: '80px', textAlign: 'right' }}>{detail.value}</span>
            <span style={{ fontSize: '14px', color: '#10b981', width: '60px', textAlign: 'right' }}>{detail.status}</span>
          </div>
        ))}
      </div>

      <button className="action-btn" style={{ background: '#f8fafc', color: '#8b5cf6', borderColor: '#ddd6fe' }}>
        <FileText size={20} />
        View Full Report
      </button>
    </div>
  );
}
