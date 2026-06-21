import React from 'react';
import { useSelector } from 'react-redux';
import { ArrowLeft, Bell } from 'lucide-react';
import './Progress.css';

const ProgressAlerts = ({ onBack }) => {
  const { notifications } = useSelector((state) => state.progress);

  return (
    <div className="progress-container">
      <div className="progress-header">
        <button className="back-button" onClick={onBack} style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: '8px' }}>
          <ArrowLeft size={24} color="#1e293b" />
        </button>
        <div>
          <h1 className="page-title">Progress Alerts</h1>
        </div>
      </div>

      <div className="list-container">
        {notifications.length === 0 ? (
          <div className="empty-state">No new progress notifications.</div>
        ) : (
          notifications.map((notif) => (
            <div className="list-item" key={notif.id} style={{ background: notif.is_read ? 'white' : '#fff7ed' }}>
              <div className="item-main" style={{ flexDirection: 'row', alignItems: 'flex-start', gap: '16px' }}>
                <div style={{ background: notif.is_read ? '#f1f5f9' : '#ffedd5', padding: '10px', borderRadius: '50%' }}>
                  <Bell size={20} color={notif.is_read ? '#94a3b8' : '#ea580c'} />
                </div>
                <div>
                  <div className="item-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {notif.title}
                    {!notif.is_read && <span style={{ width: '8px', height: '8px', background: '#ea580c', borderRadius: '50%', display: 'inline-block' }}></span>}
                  </div>
                  <div style={{ color: '#475569', fontSize: '14px', marginTop: '4px' }}>{notif.message}</div>
                  <div style={{ color: '#94a3b8', fontSize: '12px', marginTop: '8px' }}>{new Date(notif.created_at).toLocaleString()}</div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ProgressAlerts;
