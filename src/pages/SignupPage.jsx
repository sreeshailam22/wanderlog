import React from 'react';
import SignupForm from '../components/Auth/SignupForm';

export function SignupPage() {
  return (
    <div className="auth-page-container">
      {/* Decorative gradient glowing spots */}
      <div className="glow-spot glow-1"></div>
      <div className="glow-spot glow-2"></div>
      
      <div className="auth-content-wrapper">
        <SignupForm />
      </div>
    </div>
  );
}
export default SignupPage;
