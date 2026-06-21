import React from 'react';
import { useSelector } from 'react-redux';
import { Target, Trophy, TrendingUp, AlertTriangle, Star, Activity, BookOpen, Percent } from 'lucide-react';
import './Academic.css';

const Analytics = () => {
  const { analytics, isLoading } = useSelector((state) => state.academic);

  if (isLoading) return <div className="loading-state">Analyzing performance data...</div>;
  if (!analytics) return <div className="empty-state">Not enough data to generate analytics yet.</div>;

  return (
    <div className="academic-card">
      <h3 className="card-title" style={{ marginBottom: '20px' }}>Comprehensive Analytics</h3>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        
        <div style={{ padding: '15px', background: '#f8f9fa', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '15px' }}>
          <div style={{ padding: '12px', background: '#e0e7ff', color: '#4361ee', borderRadius: '50%' }}>
            <Percent size={24} />
          </div>
          <div>
            <div style={{ color: '#666', fontSize: '13px', fontWeight: '500' }}>Overall Percentage</div>
            <div style={{ fontSize: '22px', fontWeight: '700', color: '#333' }}>{analytics.overall_percentage}%</div>
          </div>
        </div>

        <div style={{ padding: '15px', background: '#f8f9fa', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '15px' }}>
          <div style={{ padding: '12px', background: '#fff4de', color: '#f72585', borderRadius: '50%' }}>
            <Trophy size={24} />
          </div>
          <div>
            <div style={{ color: '#666', fontSize: '13px', fontWeight: '500' }}>Class Rank</div>
            <div style={{ fontSize: '22px', fontWeight: '700', color: '#333' }}>#{analytics.rank}</div>
          </div>
        </div>

        <div style={{ padding: '15px', background: '#f8f9fa', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '15px' }}>
          <div style={{ padding: '12px', background: '#d1fae5', color: '#10b981', borderRadius: '50%' }}>
            <TrendingUp size={24} />
          </div>
          <div>
            <div style={{ color: '#666', fontSize: '13px', fontWeight: '500' }}>Improvement</div>
            <div style={{ fontSize: '22px', fontWeight: '700', color: '#333' }}>+{analytics.improvement_percentage}%</div>
          </div>
        </div>

        <div style={{ padding: '15px', background: '#f8f9fa', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '15px' }}>
          <div style={{ padding: '12px', background: '#e0f2fe', color: '#0ea5e9', borderRadius: '50%' }}>
            <Activity size={24} />
          </div>
          <div>
            <div style={{ color: '#666', fontSize: '13px', fontWeight: '500' }}>Attendance</div>
            <div style={{ fontSize: '22px', fontWeight: '700', color: '#333' }}>{analytics.attendance_percentage}%</div>
          </div>
        </div>

      </div>

      <div style={{ marginTop: '25px' }}>
        <h4 style={{ fontSize: '16px', color: '#333', marginBottom: '15px' }}>Subject Insights</h4>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 15px', background: '#f0fdf4', borderRadius: '8px', borderLeft: '4px solid #10b981' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Star size={18} color="#10b981" />
              <span style={{ fontWeight: '600', color: '#333' }}>Highest / Strong Subject</span>
            </div>
            <span style={{ fontWeight: '700', color: '#10b981' }}>{analytics.highest_subject}</span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 15px', background: '#fef2f2', borderRadius: '8px', borderLeft: '4px solid #ef4444' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <AlertTriangle size={18} color="#ef4444" />
              <span style={{ fontWeight: '600', color: '#333' }}>Lowest / Weak Subject</span>
            </div>
            <span style={{ fontWeight: '700', color: '#ef4444' }}>{analytics.lowest_subject}</span>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 15px', background: '#f8fafc', borderRadius: '8px', borderLeft: '4px solid #64748b' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <BookOpen size={18} color="#64748b" />
              <span style={{ fontWeight: '600', color: '#333' }}>Average Exam Marks</span>
            </div>
            <span style={{ fontWeight: '700', color: '#64748b' }}>{analytics.average_marks}%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
