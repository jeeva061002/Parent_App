import { useState } from 'react';
import { GraduationCap, Loader2 } from 'lucide-react';

export default function Auth({ onSuccess }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email) return;

    setIsLoading(true);
    setError('');

    try {
      const res = await fetch('http://localhost:4000/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      const data = await res.json();

      if (data.success) {
        onSuccess(name, email, data.testOtp);
      } else {
        setError(data.message || 'Failed to send OTP.');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="screen-container slide-in">
      <div className="auth-header">
        <div className="auth-logo">
          <GraduationCap size={40} />
        </div>
        <h1 className="auth-title">Parent Mobile App</h1>
        <p className="auth-subtitle">Welcome Back! Enter your details to continue</p>
      </div>

      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="input-group">
          <label>Full Name</label>
          <input 
            type="text" 
            placeholder="e.g. Ravi Kumar" 
            value={name} 
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="input-group">
          <label>Email Address</label>
          <input 
            type="email" 
            placeholder="e.g. ravi@example.com" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="error-message">{error}</div>

        <button type="submit" className="btn-primary" disabled={isLoading || !name || !email}>
          {isLoading ? <Loader2 className="animate-spin" /> : 'Send OTP'}
        </button>
      </form>
    </div>
  );
}
