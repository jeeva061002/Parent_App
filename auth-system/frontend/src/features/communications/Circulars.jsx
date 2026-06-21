import React, { useState, useEffect } from 'react';
import { ArrowLeft, FileText, Download } from 'lucide-react';
import axios from 'axios';
import './communications.css';

const Circulars = ({ onBack }) => {
  const [circulars, setCirculars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCirculars();
  }, []);

  const fetchCirculars = async () => {
    try {
      const response = await axios.get('http://localhost:4000/api/v1/communications/circulars');
      setCirculars(response.data);
    } catch (error) {
      console.error("Error fetching circulars:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="list-container">
      <header className="comm-header">
        <button onClick={onBack} className="back-btn"><ArrowLeft size={24} /></button>
        <h2>Circulars / Notices</h2>
      </header>

      <div className="list-content">
        {loading ? (
          <div style={{ textAlign: 'center', padding: '20px' }}>Loading...</div>
        ) : circulars.length === 0 ? (
          <div style={{ textAlign: 'center', color: '#94a3b8', marginTop: '20px' }}>No circulars available.</div>
        ) : (
          circulars.map(item => (
            <div key={item.id} className="list-card">
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                <div style={{ color: '#8b5cf6', marginTop: '2px' }}><FileText size={20} /></div>
                <div style={{ flex: 1 }}>
                  <h3 className="list-card-title">{item.title}</h3>
                  <p className="list-card-desc">{item.description}</p>
                  <div className="list-card-meta">
                    <span>Issued on {new Date(item.date_issued).toLocaleDateString()}</span>
                    {item.attachment_url && (
                      <button style={{ background: 'none', border: 'none', color: '#2563eb', display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}>
                        <Download size={14} /> Download PDF
                      </button>
                    )}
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

export default Circulars;
