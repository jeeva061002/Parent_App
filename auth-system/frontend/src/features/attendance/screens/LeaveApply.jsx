import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowLeft, Loader2, CheckCircle } from 'lucide-react';
import { applyLeave } from '../store/attendanceSlice';
import '../components/Attendance.css';

export default function LeaveApply({ studentId = 1, onBack, onNavigate }) {
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [reason, setReason] = useState('');
  const [attachment, setAttachment] = useState('');
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const dispatch = useDispatch();
  const loading = useSelector((state) => state.attendance.loading.apply);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!fromDate || !toDate || !reason) {
      setErrorMsg('Please fill in all required fields.');
      return;
    }

    if (new Date(fromDate) > new Date(toDate)) {
      setErrorMsg('From Date cannot be after To Date.');
      return;
    }

    setErrorMsg('');

    try {
      const result = await dispatch(applyLeave({
        studentId,
        fromDate,
        toDate,
        reason,
        attachmentUrl: attachment || null
      })).unwrap();

      if (result) {
        setSuccess(true);
        setTimeout(() => {
          onNavigate('leaves');
        }, 1500);
      }
    } catch (err) {
      setErrorMsg(err || 'Failed to submit leave request. Please try again.');
    }
  };

  return (
    <div className="attendance-screen slide-in">
      <div className="attn-header" style={{ background: 'linear-gradient(135deg, #0d9488, #0f766e)' }}>
        <button className="attn-back-btn" onClick={onBack}>
          <ArrowLeft size={20} />
        </button>
        <h1>Apply Leave</h1>
      </div>

      <div style={{ padding: '20px' }}>
        {success ? (
          <div style={{ textAlign: 'center', padding: '40px 20px', backgroundColor: 'white', borderRadius: '16px', boxShadow: '0 2px 12px rgba(0,0,0,0.03)' }}>
            <div style={{ color: '#10b981', display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
              <CheckCircle size={64} />
            </div>
            <h3 style={{ fontSize: '17px', fontWeight: '700', color: '#111827', marginBottom: '8px' }}>Leave Request Submitted</h3>
            <p style={{ fontSize: '13px', color: '#6b7280' }}>Your leave application has been submitted and is pending review.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            
            <div className="input-group">
              <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>Student Name</label>
              <input 
                type="text" 
                value="Rahul Kumar" 
                disabled 
                style={{ padding: '12px', borderRadius: '10px', border: '1px solid #e5e7eb', background: '#f3f4f6', color: '#6b7280', fontSize: '14px' }}
              />
            </div>

            <div className="input-group">
              <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>From Date *</label>
              <input 
                type="date" 
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                required
                style={{ padding: '12px', borderRadius: '10px', border: '1px solid #e5e7eb', fontSize: '14px' }}
              />
            </div>

            <div className="input-group">
              <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>To Date *</label>
              <input 
                type="date" 
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                required
                style={{ padding: '12px', borderRadius: '10px', border: '1px solid #e5e7eb', fontSize: '14px' }}
              />
            </div>

            <div className="input-group">
              <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>Reason *</label>
              <textarea 
                rows="4" 
                placeholder="e.g. Fever, family emergency, etc."
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                required
                style={{ padding: '12px', borderRadius: '10px', border: '1px solid #e5e7eb', fontSize: '14px', fontFamily: 'inherit', resize: 'none' }}
              />
            </div>

            <div className="input-group">
              <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>Attachment (Optional)</label>
              <input 
                type="text" 
                placeholder="e.g. http://example.com/medical_certificate.pdf"
                value={attachment}
                onChange={(e) => setAttachment(e.target.value)}
                style={{ padding: '12px', borderRadius: '10px', border: '1px solid #e5e7eb', fontSize: '14px' }}
              />
            </div>

            {errorMsg && (
              <div style={{ color: '#ef4444', fontSize: '13px', textAlign: 'center', fontWeight: '500' }}>
                {errorMsg}
              </div>
            )}

            <button 
              type="submit" 
              className="btn-primary" 
              disabled={loading || !fromDate || !toDate || !reason}
              style={{ background: 'linear-gradient(135deg, #10b981, #059669)', border: 'none', padding: '14px', borderRadius: '12px', color: 'white', fontWeight: '700', fontSize: '15px', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : 'Submit Application'}
            </button>

          </form>
        )}
      </div>
    </div>
  );
}
