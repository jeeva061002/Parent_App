import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { generateAdmitCard } from '../store/academicSlice';
import { Printer, Download, Share2 } from 'lucide-react';
import './Academic.css';

const AdmitCard = () => {
  const dispatch = useDispatch();
  const { admitCardInfo, isLoading, studentInfo } = useSelector((state) => state.academic);

  useEffect(() => {
    if (studentInfo?.student_id) {
      dispatch(generateAdmitCard(studentInfo.student_id));
    }
  }, [dispatch, studentInfo]);

  if (isLoading) return <div className="loading-state">Generating Admit Card...</div>;

  return (
    <div className="academic-card">
      <div className="report-card-header">
        <div>
          <h3 className="card-title" style={{ margin: 0 }}>Hall Ticket / Admit Card</h3>
          <p style={{ color: '#666', margin: '5px 0 0 0' }}>Term Examinations 2026-27</p>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button className="icon-btn" title="Download">
            <Download size={20} color="#4361ee" />
          </button>
          <button className="icon-btn" title="Print">
            <Printer size={20} color="#4361ee" />
          </button>
          <button className="icon-btn" title="Share">
            <Share2 size={20} color="#4361ee" />
          </button>
        </div>
      </div>
      
      {admitCardInfo?.pdf_url ? (
        <div style={{ marginTop: '20px', border: '1px solid #eee', borderRadius: '12px', overflow: 'hidden', height: '500px' }}>
          <iframe 
            src={`http://localhost:4000${admitCardInfo.pdf_url}`} 
            width="100%" 
            height="100%" 
            style={{ border: 'none' }}
            title="Admit Card PDF Preview"
          />
        </div>
      ) : (
        <div className="empty-state">No Admit Card available for download.</div>
      )}
    </div>
  );
};

export default AdmitCard;
