import React from 'react';
import { useSelector } from 'react-redux';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import './Progress.css';

const ProgressRemarks = ({ onBack }) => {
  const { teacherComments } = useSelector((state) => state.progress);

  return (
    <div className="progress-container">
      <div className="progress-header">
        <button className="back-button" onClick={onBack} style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: '8px' }}>
          <ArrowLeft size={24} color="#1e293b" />
        </button>
        <div>
          <h1 className="page-title">Educator Insights</h1>
        </div>
      </div>

      <div className="list-container">
        {teacherComments.length === 0 ? (
          <div className="empty-state">No comments available.</div>
        ) : (
          teacherComments.map((comment) => (
            <div className="list-item" key={comment.id} style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
              <div style={{ background: '#f3e8ff', padding: '12px', borderRadius: '50%', flexShrink: 0 }}>
                <MessageCircle size={24} color="#9333ea" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <div>
                    <div style={{ fontWeight: '700', color: '#1e293b', fontSize: '15px' }}>{comment.teacher_name}</div>
                    <div style={{ color: '#64748b', fontSize: '13px' }}>{comment.teacher_subject}</div>
                  </div>
                  <div style={{ fontSize: '12px', color: '#94a3b8' }}>
                    {new Date(comment.created_at).toLocaleDateString()}
                  </div>
                </div>
                <div style={{ color: '#334155', fontSize: '14px', lineHeight: '1.5', background: '#f8fafc', padding: '12px', borderRadius: '8px', fontStyle: 'italic' }}>
                  "{comment.comment}"
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ProgressRemarks;
