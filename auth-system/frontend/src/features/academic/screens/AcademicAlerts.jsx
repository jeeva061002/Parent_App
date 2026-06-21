import React from 'react';
import { useSelector } from 'react-redux';
import { ArrowLeft, Bell, BookOpen, AlertCircle, FileText, MessageSquare } from 'lucide-react';
import './Academic.css';

const AcademicAlerts = ({ onBack, onNavigate }) => {
  const { notifications } = useSelector((state) => state.academic);

  const getIcon = (title) => {
    if (title.includes("Result")) return <FileText size={20} color="#3b82f6" />;
    if (title.includes("Material")) return <BookOpen size={20} color="#8b5cf6" />;
    if (title.includes("Comment")) return <MessageSquare size={20} color="#10b981" />;
    return <AlertCircle size={20} color="#f59e0b" />;
  };

  return (
    <div className="academic-container">
      <div className="academic-header">
        <button className="back-button" onClick={() => onBack()}>
          <ArrowLeft size={24} color="#1e293b" />
        </button>
        <div>
          <h1 className="page-title">Academic Notifications</h1>
        </div>
      </div>

      <div className="list-container">
        {notifications.length === 0 ? (
          <div className="empty-state">You're all caught up!</div>
        ) : (
          notifications.map((notif) => (
            <div className="list-item" key={notif.id} style={{ background: notif.is_read ? 'white' : '#f0fdfa' }}>
              <div className="item-main" style={{ flexDirection: 'row', alignItems: 'flex-start', gap: '16px' }}>
                <div style={{ background: notif.is_read ? '#f1f5f9' : '#ccfbf1', padding: '10px', borderRadius: '50%' }}>
                  {getIcon(notif.title)}
                </div>
                <div>
                  <div className="item-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {notif.title}
                    {!notif.is_read && <span style={{ width: '8px', height: '8px', background: '#0d9488', borderRadius: '50%', display: 'inline-block' }}></span>}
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

export default AcademicAlerts;
