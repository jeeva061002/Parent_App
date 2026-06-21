import { useState } from 'react';
import { ArrowLeft, Loader2, School } from 'lucide-react';

export default function Admission({ onBack, onSuccess, testAdmissionNumber = "ADM2024089" }) {
  const [admissionNumber, setAdmissionNumber] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!admissionNumber) return;

    setIsLoading(true);
    setError('');

    try {
      const res = await fetch('http://localhost:4000/api/students/verify-admission', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ admissionNumber })
      });
      const data = await res.json();

      if (data.success) {
        onSuccess(data.student);
      } else {
        setError(data.message || 'Invalid Admission Number.');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="screen-container slide-in">
      <div className="otp-header">
        <button className="back-btn" onClick={onBack}>
          <ArrowLeft size={24} />
        </button>
      </div>

      <div className="auth-header">
        <div className="auth-logo">
          <School size={40} />
        </div>
        <h1 className="auth-title">Verify Student</h1>
        <p className="auth-subtitle">Enter student admission number to continue</p>
      </div>

      {testAdmissionNumber && (
        <div className="test-otp-card" style={{marginTop: '20px', marginBottom: '20px'}}>
          <div className="test-otp-card-header">
            <span className="test-otp-pulse"></span>
            <strong>TEST MODE ACTIVATED</strong>
          </div>
          <p>For testing, use the following admission numbers:</p>
          <div className="test-otp-code" style={{marginBottom: '10px'}}>{testAdmissionNumber} (Rahul Kumar)</div>
          <div className="test-otp-code">ADM2024090 (Ananya Sharma)</div>
        </div>
      )}

      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="input-group">
          <label>Admission Number</label>
          <input 
            type="text" 
            placeholder="e.g. ADM12345" 
            value={admissionNumber} 
            onChange={(e) => setAdmissionNumber(e.target.value)}
            required
            autoComplete="off"
          />
        </div>

        {error && <div className="error-message">{error}</div>}

        <button type="submit" className="btn-primary" disabled={isLoading || !admissionNumber}>
          {isLoading ? <Loader2 className="animate-spin" /> : 'Access Dashboard'}
        </button>
      </form>
    </div>
  );
}
