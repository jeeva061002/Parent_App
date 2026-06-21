import React from 'react';
import { useSelector } from 'react-redux';
import { ArrowLeft, UserCheck } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import './Progress.css';

const BehaviourReport = ({ onBack }) => {
  const { behaviour } = useSelector((state) => state.progress);

  if (!behaviour) return <div className="progress-container"><div className="empty-state">No behaviour data available.</div></div>;

  const data = [
    { subject: 'Discipline', A: behaviour.discipline_rating },
    { subject: 'Respect', A: behaviour.respect_rating },
    { subject: 'Responsibility', A: behaviour.responsibility_rating },
    { subject: 'Cooperation', A: behaviour.cooperation_rating },
    { subject: 'Punctuality', A: behaviour.punctuality_rating },
  ];

  return (
    <div className="progress-container">
      <div className="progress-header">
        <button className="back-button" onClick={onBack} style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: '8px' }}>
          <ArrowLeft size={24} color="#1e293b" />
        </button>
        <div>
          <h1 className="page-title">Behaviour Report</h1>
        </div>
      </div>

      <div className="chart-container">
        <h3 style={{ margin: '0 0 16px 0', color: '#1e293b', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <UserCheck size={20} color="#059669" />
          Overall Rating: <span style={{ color: '#16a34a' }}>{behaviour.overall_rating}</span>
        </h3>
        <p style={{ color: '#475569', fontSize: '14px', lineHeight: '1.5', marginBottom: '24px' }}>
          {behaviour.remarks}
        </p>
        
        <div style={{ height: '300px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{ top: 20, right: 30, left: -20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="subject" tick={{fontSize: 12, fill: '#64748b'}} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} tick={{fontSize: 12, fill: '#64748b'}} axisLine={false} tickLine={false} />
              <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)'}} />
              <Bar dataKey="A" fill="#0ea5e9" radius={[4, 4, 0, 0]} barSize={30} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default BehaviourReport;
