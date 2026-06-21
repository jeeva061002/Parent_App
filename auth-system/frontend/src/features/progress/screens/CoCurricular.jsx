import React from 'react';
import { useSelector } from 'react-redux';
import { ArrowLeft, Award } from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import './Progress.css';

const CoCurricular = ({ onBack }) => {
  const { coCurricular } = useSelector((state) => state.progress);

  // Group activities for doughnut chart
  const categoryCounts = coCurricular.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + 1;
    return acc;
  }, {});

  const data = Object.keys(categoryCounts).map(cat => ({
    name: cat,
    value: categoryCounts[cat]
  }));

  const COLORS = ['#ef4444', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];

  return (
    <div className="progress-container">
      <div className="progress-header">
        <button className="back-button" onClick={onBack} style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: '8px' }}>
          <ArrowLeft size={24} color="#1e293b" />
        </button>
        <div>
          <h1 className="page-title">Co-Curricular</h1>
        </div>
      </div>

      {coCurricular.length > 0 && (
        <div className="chart-container" style={{ textAlign: 'center' }}>
          <h3 style={{ margin: '0 0 16px 0', color: '#1e293b' }}>Activity Distribution</h3>
          <div style={{ height: '200px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      <div className="list-container">
        <h3 style={{ margin: '0 0 8px 0', color: '#1e293b' }}>Timeline</h3>
        {coCurricular.length === 0 ? (
          <div className="empty-state">No co-curricular activities recorded.</div>
        ) : (
          coCurricular.map((activity, index) => (
            <div className="list-item" key={activity.id} style={{ alignItems: 'flex-start', borderLeft: `4px solid ${COLORS[index % COLORS.length]}` }}>
              <div>
                <div className="item-title">{activity.activity_name}</div>
                <div className="item-subtitle" style={{ display: 'flex', gap: '8px', alignItems: 'center', marginTop: '4px' }}>
                  <span style={{ background: '#f1f5f9', padding: '2px 8px', borderRadius: '12px' }}>{activity.category}</span>
                  • {new Date(activity.event_date).toLocaleDateString()}
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#059669', fontWeight: '600', fontSize: '14px' }}>
                  <Award size={16} /> {activity.achievement}
                </div>
                <div style={{ fontSize: '12px', color: '#64748b', marginTop: '4px' }}>{activity.status}</div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CoCurricular;
