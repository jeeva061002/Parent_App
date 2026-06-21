import React from 'react';
import { useSelector } from 'react-redux';
import { ArrowLeft, MessageSquare, Clock } from 'lucide-react';
import './Academic.css';

const TeacherRemarks = ({ onBack, onNavigate }) => {
  const { comments } = useSelector((state) => state.academic);

  return (
    <div className="academic-container">
      <div className="academic-header">
        <button className="back-button" onClick={() => onBack()}>
          <ArrowLeft size={24} color="#1e293b" />
        </button>
        <div>
          <h1 className="page-title">Teacher Remarks</h1>
        </div>
      </div>

      <div className="list-container">
        {comments.length === 0 ? (
          <div className="empty-state">No remarks published yet.</div>
        ) : (
          comments.map((comment) => (
            <div className="list-item" key={comment.id} style={{ alignItems: 'flex-start' }}>
              <div style={{ background: '#eff6ff', padding: '12px', borderRadius: '50%', marginRight: '16px' }}>
                <MessageSquare size={20} color="#3b82f6" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <div style={{ fontWeight: '600', color: '#1e293b' }}>{comment.teacher_name}</div>
                  <div style={{ fontSize: '12px', color: '#64748b', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Clock size={12} /> {new Date(comment.created_at).toLocaleDateString()}
                  </div>
                </div>
                <div style={{ color: '#475569', fontSize: '14px', lineHeight: '1.5' }}>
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

export default TeacherRemarks;
