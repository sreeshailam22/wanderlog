import React from 'react';
import LoginForm from '../components/Auth/LoginForm';

export function LoginPage() {
  return (
    <div className="auth-page-container">
      {/* Decorative gradient glowing spots */}
      <div className="glow-spot glow-1"></div>
      <div className="glow-spot glow-2"></div>
      
      <div className="auth-content-wrapper">
        <LoginForm />
      </div>
    </div>
  );
}
export default LoginPage;
