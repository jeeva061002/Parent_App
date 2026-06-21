import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowLeft, Download, FileText, Printer, Share2 } from 'lucide-react';
import { generateReportCard } from '../store/academicSlice';
import './Academic.css';

const ReportCard = ({ onBack, onNavigate }) => {
  const dispatch = useDispatch();
  const { exams, studentInfo, reportCardInfo, isLoading } = useSelector((state) => state.academic);
  const [selectedExam, setSelectedExam] = useState(exams.length > 0 ? exams[0].exam_id : null);

  const handleGenerate = ({ onBack, onNavigate }) => {
    if (studentInfo && selectedExam) {
      dispatch(generateReportCard({ studentId: studentInfo.student_id, examId: selectedExam }));
    }
  };

  const handleDownload = ({ onBack, onNavigate }) => {
    if (reportCardInfo && reportCardInfo.pdf_url) {
      window.open(`http://localhost:4000${reportCardInfo.pdf_url}`, '_blank');
    }
  };

  return (
    <div className="academic-container">
      <div className="academic-header">
        <button className="back-button" onClick={() => onBack()}>
          <ArrowLeft size={24} color="#1e293b" />
        </button>
        <div>
          <h1 className="page-title">Official Report Card</h1>
        </div>
      </div>

      <div className="academic-card" style={{ flexDirection: 'column', gap: '20px' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#1e293b' }}>Select Exam Term</label>
          <select 
            style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '16px' }}
            value={selectedExam || ''}
            onChange={(e) => setSelectedExam(parseInt(e.target.value))}
          >
            {exams.map(exam => (
              <option key={exam.exam_id} value={exam.exam_id}>{exam.exam_name}</option>
            ))}
          </select>
        </div>

        <button 
          className="action-button" 
          style={{ width: '100%', justifyContent: 'center', padding: '14px' }}
          onClick={handleGenerate}
          disabled={isLoading}
        >
          {isLoading ? 'Generating PDF...' : 'Generate Report Card'}
        </button>

        {reportCardInfo && reportCardInfo.exam_id === selectedExam && (
          <div style={{ marginTop: '24px', borderTop: '1px solid #e2e8f0', paddingTop: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', background: '#f8fafc', padding: '16px', borderRadius: '12px' }}>
              <FileText size={32} color="#ef4444" />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: '600', color: '#1e293b' }}>{reportCardInfo.exam_name} Report Card.pdf</div>
                <div style={{ fontSize: '13px', color: '#64748b' }}>Generated on {new Date(reportCardInfo.generated_at).toLocaleDateString()}</div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
              <button className="action-button" onClick={handleDownload} style={{ flex: 1, justifyContent: 'center' }}>
                <Download size={18} /> Download
              </button>
              <button className="action-button" onClick={handleDownload} style={{ flex: 1, justifyContent: 'center', background: '#f1f5f9', color: '#0f172a' }}>
                <Printer size={18} /> Print
              </button>
              <button className="action-button" style={{ flex: 1, justifyContent: 'center', background: '#f1f5f9', color: '#0f172a' }}>
                <Share2 size={18} /> Share
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReportCard;
