import React from 'react';
import { ArrowLeft, MessageSquare, ShieldAlert, Radio, FileText, Calendar, BellRing, Smartphone } from 'lucide-react';
import './communications.css';

const CommunicationDashboard = ({ onNavigate, onBack }) => {
  const commOptions = [
    { id: 'chat-teacher', label: 'Chat with Teacher', icon: <MessageSquare size={24} />, color: 'var(--primary-blue)', desc: 'Direct chat with class teacher' },
    { id: 'chat-admin', label: 'Chat with Admin', icon: <ShieldAlert size={24} />, color: '#f59e0b', desc: 'Queries related to fees/transport' },
    { id: 'announcements', label: 'School Announcements', icon: <Radio size={24} />, color: '#10b981', desc: 'General notices & news' },
    { id: 'circulars', label: 'Circulars/Notices', icon: <FileText size={24} />, color: '#8b5cf6', desc: 'Official letters and PDFs' },
    { id: 'events', label: 'Events Notification', icon: <Calendar size={24} />, color: '#ec4899', desc: 'Upcoming school events' },
    { id: 'alerts', label: 'Push & SMS Alerts', icon: <BellRing size={24} />, color: '#ef4444', desc: 'Notification logs and settings' },
  ];

  return (
    <div className="comm-dashboard">
      <header className="comm-header">
        <button onClick={onBack} className="back-btn"><ArrowLeft size={24} /></button>
        <h2>Communications Hub</h2>
      </header>

      <div className="comm-content">
        <div className="comm-grid">
          {commOptions.map(opt => (
            <div key={opt.id} className="comm-card" onClick={() => onNavigate(`communications/${opt.id}`)}>
              <div className="comm-icon" style={{ backgroundColor: opt.color + '20', color: opt.color }}>
                {opt.icon}
              </div>
              <div className="comm-info">
                <h3>{opt.label}</h3>
                <p>{opt.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CommunicationDashboard;
