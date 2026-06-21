import React from 'react';
import { useSelector } from 'react-redux';
import { ArrowLeft } from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import './Progress.css';

const OverallProgress = ({ onBack }) => {
  const { overall } = useSelector((state) => state.progress);

  if (!overall) {
    return <div className="progress-container"><div className="empty-state">Data unavailable.</div></div>;
  }

  const data = [
    { name: 'Academic', value: overall.academic_score, color: '#3b82f6' },
    { name: 'Co-Curricular', value: overall.co_curricular_score, color: '#f59e0b' },
    { name: 'Behaviour', value: overall.behaviour_score, color: '#10b981' },
    { name: 'Attendance', value: overall.attendance_score, color: '#6366f1' },
  ];

  const getColorClass = (score) => {
    if (score >= 90) return 'badge-excellent';
    if (score >= 75) return 'badge-good';
    return 'badge-poor';
  };

  return (
    <div className="progress-container">
      <div className="progress-header">
        <button className="back-button" onClick={onBack} style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: '8px' }}>
          <ArrowLeft size={24} color="#1e293b" />
        </button>
        <div>
          <h1 className="page-title">Overall Progress</h1>
        </div>
      </div>

      <div className="chart-container" style={{ textAlign: 'center' }}>
        <h3 style={{ margin: '0 0 24px 0', color: '#1e293b' }}>Holistic Score Distribution</h3>
        <div style={{ height: '250px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div style={{ position: 'relative', top: '-145px', fontSize: '32px', fontWeight: '800', color: '#1e293b' }}>
          {overall.overall_progress}%
        </div>
      </div>

      <div className="list-container">
        {data.map((item) => (
          <div className="list-item" key={item.name}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '16px', height: '16px', borderRadius: '50%', background: item.color }}></div>
              <div className="item-title" style={{ margin: 0 }}>{item.name}</div>
            </div>
            <div className={`progress-badge ${getColorClass(item.value)}`}>
              {item.value}%
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OverallProgress;
