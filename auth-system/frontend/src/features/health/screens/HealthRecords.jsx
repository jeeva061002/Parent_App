import React from 'react';
import { useSelector } from 'react-redux';
import { ArrowLeft, Download, ShieldPlus } from 'lucide-react';
import '../styles/Health.css';

export default function HealthRecords({ onBack }) {
  const { data, status } = useSelector((state) => state.health);

  if (status !== 'succeeded' || !data) {
    return <div className="health-page slide-in">Loading...</div>;
  }

  const { overview } = data;

  return (
    <div className="health-page slide-in">
      <div className="health-header">
        <button className="back-btn" onClick={onBack}>
          <ArrowLeft size={24} />
        </button>
        <div className="header-title">Health Records</div>
        <div style={{ width: 40 }} /> {/* Spacer */}
      </div>

      <div className="status-card good">
        <div style={{ flex: 1 }}>
          <div className="status-title">Health Summary</div>
          <div className="status-value">{overview.status}</div>
          <div className="status-sub">Overall Health Status</div>
        </div>
        <div>
          <ShieldPlus size={48} color="rgba(255,255,255,0.8)" />
        </div>
      </div>

      <div className="info-list">
        <div className="info-item">
          <span className="info-label">Blood Group</span>
          <span className="info-value">{overview.bloodGroup}</span>
        </div>
        <div className="info-item">
          <span className="info-label">Allergies</span>
          <span className="info-value">{overview.allergies}</span>
        </div>
        <div className="info-item">
          <span className="info-label">Chronic Conditions</span>
          <span className="info-value">{overview.chronicConditions}</span>
        </div>
        <div className="info-item">
          <span className="info-label">Current Medication</span>
          <span className="info-value">{overview.currentMedication}</span>
        </div>
        <div className="info-item">
          <span className="info-label">Organ Donor</span>
          <span className="info-value">{overview.organDonor}</span>
        </div>
        <div className="info-item">
          <span className="info-label">Last Updated</span>
          <span className="info-value">{overview.lastUpdated}</span>
        </div>
      </div>

      <button className="action-btn">
        <Download size={20} />
        Download Health Summary
      </button>
    </div>
  );
}
