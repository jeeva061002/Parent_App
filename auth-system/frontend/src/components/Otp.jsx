import { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Loader2, ShieldCheck } from 'lucide-react';

export default function Otp({ email, name, testOtp: initialTestOtp, onSuccess, onBack }) {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [timer, setTimer] = useState(25);
  const [testOtp, setTestOtp] = useState(initialTestOtp);
  const inputRefs = useRef([]);

  useEffect(() => {
    if (timer > 0) {
      const id = setTimeout(() => setTimer(timer - 1), 1000);
      return () => clearTimeout(id);
    }
  }, [timer]);

  const handleChange = (index, value) => {
    if (isNaN(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto focus next
    if (value && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const otpString = otp.join('');
    if (otpString.length !== 6) {
      setError('Please enter a 6-digit code.');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const res = await fetch('http://localhost:4000/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, otp: otpString })
      });
      const data = await res.json();

      if (data.success) {
        onSuccess(data.token, data.user);
      } else {
        setError(data.message || 'Invalid OTP.');
        setOtp(['', '', '', '', '', '']);
        inputRefs.current[0].focus();
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    setTimer(25);
    try {
      const res = await fetch('http://localhost:4000/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      const data = await res.json();
      if (data.success && data.testOtp) {
        setTestOtp(data.testOtp);
      }
    } catch (err) {
      setError('Failed to resend.');
    }
  };

  return (
    <div className="screen-container slide-in">
      <div className="otp-header">
        <button className="back-btn" onClick={onBack}>
          <ArrowLeft size={24} />
        </button>
        <div className="otp-title-area">
          <h2>OTP Verification</h2>
        </div>
      </div>

      <div className="otp-instructions">
        <p>We have sent OTP to</p>
        <p className="otp-email-display">{email}</p>
      </div>

      {testOtp && (
        <div className="test-otp-card">
          <div className="test-otp-card-header">
            <span className="test-otp-pulse"></span>
            <strong>TEST MODE ACTIVATED</strong>
          </div>
          <p>We detected you are testing or using a different email. Use the code below to login:</p>
          <div className="test-otp-code">{testOtp}</div>
        </div>
      )}

      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="otp-inputs">
          {otp.map((digit, i) => (
            <input
              key={i}
              type="text"
              maxLength="1"
              className="otp-digit"
              value={digit}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              ref={(el) => (inputRefs.current[i] = el)}
            />
          ))}
        </div>

        <div className="error-message">{error}</div>

        <button type="submit" className="btn-primary" disabled={isLoading}>
          {isLoading ? <Loader2 className="animate-spin" /> : 'Verify & Proceed'}
        </button>

        <div className="resend-container">
          Resend OTP in <strong>00:{timer.toString().padStart(2, '0')}</strong>
          <button 
            type="button" 
            className="resend-btn" 
            disabled={timer > 0} 
            onClick={handleResend}
          >
            Resend
          </button>
        </div>
      </form>

      <div style={{ textAlign: 'center', padding: '20px', color: '#6b7280', fontSize: '13px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
        <ShieldCheck size={16} /> Secure & Encrypted
      </div>
    </div>
  );
}
