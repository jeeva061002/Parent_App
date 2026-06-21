import React, { useState, useEffect } from 'react';
import { ArrowLeft, BellRing, Smartphone, Mail, CheckCircle, XCircle } from 'lucide-react';
import axios from 'axios';
import './communications.css';

const Alerts = ({ onBack }) => {
  const [logs, setLogs] = useState([]);
  const [prefs, setPrefs] = useState({ push_enabled: true, sms_enabled: true, email_enabled: true });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [logsRes, prefsRes] = await Promise.all([
        axios.get('http://localhost:4000/api/v1/communications/logs'),
        axios.get('http://localhost:4000/api/v1/communications/preferences')
      ]);
      setLogs(logsRes.data);
      setPrefs(prefsRes.data);
    } catch (error) {
      console.error("Error fetching alerts data:", error);
    } finally {
      setLoading(false);
    }
  };

  const togglePref = async (field, value) => {
    const newPrefs = { ...prefs, [field]: value };
    setPrefs(newPrefs);
    try {
      await axios.put('http://localhost:4000/api/v1/communications/preferences', { [field]: value });
    } catch (error) {
      console.error("Error updating preference:", error);
    }
  };

  return (
    <div className="list-container">
      <header className="comm-header">
        <button onClick={onBack} className="back-btn"><ArrowLeft size={24} /></button>
        <h2>Push & SMS Alerts</h2>
      </header>

      <div className="list-content">
        <div className="list-card" style={{ marginBottom: '20px' }}>
          <h3 className="list-card-title">Alert Settings</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '12px' }}>
            <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><BellRing size={16} /> Push Notifications</span>
              <input type="checkbox" checked={prefs.push_enabled} onChange={(e) => togglePref('push_enabled', e.target.checked)} />
            </label>
            <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Smartphone size={16} /> SMS Alerts</span>
              <input type="checkbox" checked={prefs.sms_enabled} onChange={(e) => togglePref('sms_enabled', e.target.checked)} />
            </label>
            <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Mail size={16} /> Email Alerts</span>
              <input type="checkbox" checked={prefs.email_enabled} onChange={(e) => togglePref('email_enabled', e.target.checked)} />
            </label>
          </div>
        </div>

        <h3 style={{ margin: '0 0 12px 0', fontSize: '16px', color: '#1e293b' }}>Recent Logs</h3>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '20px' }}>Loading...</div>
        ) : logs.length === 0 ? (
          <div style={{ textAlign: 'center', color: '#94a3b8', marginTop: '20px' }}>No logs available.</div>
        ) : (
          logs.map(log => (
            <div key={log.id} className="list-card" style={{ padding: '12px 16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span style={{ fontSize: '12px', fontWeight: 'bold', color: log.type === 'PUSH' ? '#ef4444' : log.type === 'SMS' ? '#f59e0b' : '#3b82f6' }}>{log.type}</span>
                <span style={{ fontSize: '12px', color: '#94a3b8' }}>{new Date(log.timestamp).toLocaleString()}</span>
              </div>
              <h4 style={{ margin: '0 0 4px 0', fontSize: '14px', color: '#1e293b' }}>{log.title}</h4>
              <p style={{ margin: '0 0 8px 0', fontSize: '13px', color: '#475569' }}>{log.message}</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: log.status === 'SENT' ? '#10b981' : '#ef4444' }}>
                {log.status === 'SENT' ? <CheckCircle size={14} /> : <XCircle size={14} />} {log.status}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Alerts;
