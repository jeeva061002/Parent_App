import React from 'react';
import { useSelector } from 'react-redux';
import { ArrowLeft, Award, Trophy } from 'lucide-react';
import './Academic.css';

const RankPosition = ({ onBack, onNavigate }) => {
  const { rankHistory } = useSelector((state) => state.academic);

  const getRankColor = (rank) => {
    if (rank <= 10) return '#22c55e'; // Green
    if (rank <= 25) return '#f97316'; // Orange
    return '#ef4444'; // Red
  };

  return (
    <div className="academic-container">
      <div className="academic-header">
        <button className="back-button" onClick={() => onBack()}>
          <ArrowLeft size={24} color="#1e293b" />
        </button>
        <div>
          <h1 className="page-title">Rank Position</h1>
        </div>
      </div>

      <div className="list-container">
        {rankHistory.length === 0 ? (
          <div className="empty-state">Rank data not available yet.</div>
        ) : (
          rankHistory.map((rank) => (
            <div key={rank.id} style={{ padding: '20px', borderBottom: '1px solid #f1f5f9' }}>
              <h3 style={{ margin: '0 0 16px 0', fontSize: '18px', color: '#1e293b' }}>{rank.exam_name}</h3>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{ background: '#e0e7ff', padding: '12px', borderRadius: '50%' }}>
                    <Award size={24} color="#4f46e5" />
                  </div>
                  <div>
                    <div style={{ fontSize: '13px', color: '#64748b' }}>Class Rank</div>
                    <div style={{ fontSize: '24px', fontWeight: '700', color: getRankColor(rank.class_rank) }}>
                      {rank.class_rank}
                    </div>
                  </div>
                </div>

                <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{ background: '#fef3c7', padding: '12px', borderRadius: '50%' }}>
                    <Trophy size={24} color="#d97706" />
                  </div>
                  <div>
                    <div style={{ fontSize: '13px', color: '#64748b' }}>School Rank</div>
                    <div style={{ fontSize: '24px', fontWeight: '700', color: getRankColor(rank.school_rank) }}>
                      {rank.school_rank}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default RankPosition;
