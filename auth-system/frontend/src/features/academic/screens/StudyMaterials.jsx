import React from 'react';
import { useSelector } from 'react-redux';
import { ArrowLeft, Download, FileText } from 'lucide-react';
import './Academic.css';

const StudyMaterials = ({ onBack, onNavigate }) => {
  const { materials } = useSelector((state) => state.academic);

  const handleDownload = (url) => {
    // In a real app, we'd trigger a native download or open link
    window.open(url, '_blank');
  };

  return (
    <div className="academic-container">
      <div className="academic-header">
        <button className="back-button" onClick={() => onBack()}>
          <ArrowLeft size={24} color="#1e293b" />
        </button>
        <div>
          <h1 className="page-title">Study Materials</h1>
        </div>
      </div>

      <div className="list-container">
        {materials.length === 0 ? (
          <div className="empty-state">No study materials available.</div>
        ) : (
          materials.map((item) => (
            <div className="list-item" key={item.id}>
              <div className="item-main" style={{ flexDirection: 'row', alignItems: 'center', gap: '16px' }}>
                <div className="card-icon indigo" style={{ width: '40px', height: '40px' }}>
                  <FileText size={20} />
                </div>
                <div>
                  <div className="item-title">{item.title}</div>
                  <div className="item-subtitle">{item.subject_name} • By {item.uploaded_by}</div>
                </div>
              </div>
              <button className="action-button" onClick={() => handleDownload(item.file_url)} style={{ padding: '8px 16px', background: '#f1f5f9', color: '#0f172a' }}>
                <Download size={16} /> Download
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default StudyMaterials;
