import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Mail, Lock, Eye, EyeOff, Loader2, Globe } from 'lucide-react';

export function SignupForm() {
  const { signup, loading, error, clearError } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [localError, setLocalError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError(null);
    clearError();

    if (!email || !password || !confirmPassword) {
      setLocalError('Please fill in all fields.');
      return;
    }

    if (password !== confirmPassword) {
      setLocalError('Passwords do not match.');
      return;
    }

    try {
      const success = await signup(email, password);
      if (success) {
        navigate('/explore');
      }
    } catch (err) {
      // Handled by AuthContext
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
        
        <h2>Create an account</h2>
        <p className="auth-prompt">Join WanderLog to start building your wishlist.</p>
      </div>

      {(error || localError) && (
        <div className="notification-banner notification-error">
          <span>{localError || error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="auth-form">
        {/* Email */}
        <div className="input-group">
          <label className="input-label" htmlFor="email">Email Address</label>
          <div className="input-wrapper">
            <span className="input-icon"><Mail size={18} /></span>
            <input
              id="email"
              type="email"
              placeholder="eve.holt@reqres.in"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="form-input"
              disabled={loading}
              required
            />
          </div>
          <span className="input-hint">Note: Reqres API requires `eve.holt@reqres.in` to succeed.</span>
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

        {/* Confirm Password */}
        <div className="input-group">
          <label className="input-label" htmlFor="confirmPassword">Confirm Password</label>
          <div className="input-wrapper">
            <span className="input-icon"><Lock size={18} /></span>
            <input
              id="confirmPassword"
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="form-input"
              disabled={loading}
              required
            />
          </div>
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
              <span>Registering...</span>
            </>
          ) : (
            <span>Sign Up</span>
          )}
        </button>
      </form>

      <div className="auth-divider">
        <span>or</span>
      </div>

      <button 
        type="button" 
        onClick={() => {
          setEmail('eve.holt@reqres.in');
          setPassword('pistol');
          setConfirmPassword('pistol');
        }} 
        className="btn btn-outline google-auth-btn"
      >
        <span>Fill Supported Signup</span>
      </button>

      <div className="auth-footer">
        <p>Already have an account? <Link to="/login" className="auth-link" onClick={clearError}>Sign in</Link></p>
      </div>
    </div>
  );
}
export default SignupForm;
