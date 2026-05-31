import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Mail, Lock, Eye, EyeOff, Loader2, Globe } from 'lucide-react';

export function LoginForm() {
  const { login, loading, error, clearError } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [localError, setLocalError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError(null);
    clearError();

    if (!email || !password) {
      setLocalError('Please fill in all fields.');
      return;
    }

    try {
      const success = await login(email, password);
      if (success) {
        navigate('/explore');
      }
    } catch (err) {
      // API error is handled by AuthContext but we catch here to avoid unhandled rejections
    }
  };

  return (
    <div className="auth-form-card glass-panel animate-fade-in">
      <div className="auth-header">
        <div className="auth-logo">
          <Globe className="logo-icon animate-pulse-glow" size={48} />
          <h1>Wander<span>Log</span></h1>
          <p className="auth-subtitle">Your journey. Your bucket list.</p>
        </div>
        
        <h2>Welcome back!</h2>
        <p className="auth-prompt">Sign in to continue your adventures.</p>
      </div>

      {(error || localError) && (
        <div className="notification-banner notification-error">
          <span>{localError || error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="auth-form">
        {/* Email */}
        <div className="input-group">
          <label className="input-label" htmlFor="email">Email</label>
          <div className="input-wrapper">
            <span className="input-icon"><Mail size={18} /></span>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="form-input"
              disabled={loading}
              required
            />
          </div>
        </div>

        {/* Password */}
        <div className="input-group">
          <label className="input-label" htmlFor="password">Password</label>
          <div className="input-wrapper">
            <span className="input-icon"><Lock size={18} /></span>
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="form-input"
              disabled={loading}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="input-right-btn"
              tabIndex={-1}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <div className="forgot-password">
          <a href="#forgot" onClick={(e) => { e.preventDefault(); alert("Use the test credentials: eve.holt@reqres.in / any password"); }} className="auth-link-small">Forgot password?</a>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="btn btn-primary auth-submit-btn"
          disabled={loading}
        >
          {loading ? (
            <>
              <Loader2 className="animate-spin" size={20} />
              <span>Signing In...</span>
            </>
          ) : (
            <span>Sign In</span>
          )}
        </button>
      </form>

      <div className="auth-divider">
        <span>or</span>
      </div>

      {/* Social / Guest Logins */}
      <div className="auth-alt-buttons" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <button
          type="button"
          onClick={async () => {
            try {
              const success = await login('guest@wanderlog.com', 'guestpassword');
              if (success) navigate('/explore');
            } catch (err) {}
          }}
          className="btn btn-secondary guest-auth-btn"
          style={{ width: '100%', height: '48px' }}
        >
          <span>Browse as Guest (No Login Required)</span>
        </button>

        <button 
          type="button" 
          onClick={() => {
            setEmail('eve.holt@reqres.in');
            setPassword('cityslick');
            alert('Pre-filled test credentials! Click Sign In.');
          }} 
          className="btn btn-outline google-auth-btn"
          style={{ width: '100%', height: '48px' }}
        >
          <span className="google-icon">🔑</span>
          <span>Auto-fill Test Credentials</span>
        </button>
      </div>

      <div className="auth-footer">
        <p>Don't have an account? <Link to="/signup" className="auth-link" onClick={clearError}>Create account</Link></p>
      </div>
    </div>
  );
}
export default LoginForm;
