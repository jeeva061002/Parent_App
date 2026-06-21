import React from 'react';
import { useSelector } from 'react-redux';
import { ArrowLeft, ClipboardList, Plus } from 'lucide-react';
import '../styles/Health.css';

export default function MedicalHistory({ onBack }) {
  const { data, status } = useSelector((state) => state.health);

  if (status !== 'succeeded' || !data) {
    return <div className="health-page slide-in">Loading...</div>;
  }

  const { medicalHistory } = data;

  return (
    <div className="health-page slide-in">
      <div className="health-header">
        <button className="back-btn" onClick={onBack}>
          <ArrowLeft size={24} />
        </button>
        <div className="header-title">Medical History</div>
        <div style={{ width: 40 }} />
      </div>

      <div className="status-card" style={{ background: '#ecfdf5', color: '#065f46', border: '1px solid #a7f3d0' }}>
        <div style={{ flex: 1 }}>
          <div className="status-title" style={{ color: '#065f46' }}>Medical History</div>
          <div className="status-value" style={{ color: '#065f46' }}>No major issues</div>
          <div className="status-sub" style={{ color: '#065f46' }}>Good health history</div>
        </div>
        <div>
          <ClipboardList size={48} color="#34d399" />
        </div>
      </div>

      <div className="history-list">
        {medicalHistory.map((item, idx) => (
          <div className="history-item" key={idx}>
            <div className="history-icon-wrapper">
              <div className="history-icon" style={{ background: '#f3f4f6', color: '#10b981' }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#10b981' }} />
              </div>
              {idx < medicalHistory.length - 1 && <div className="history-line" />}
            </div>
            <div className="history-content">
              <div className="history-date">{item.date}</div>
              <div className="history-title">{item.condition}</div>
              <div className="history-desc">{item.description}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{marginTop: '24px'}}>
        <button className="action-btn">
          <Plus size={20} />
          Add New Record
        </button>
      </div>
    </div>
  );
}
