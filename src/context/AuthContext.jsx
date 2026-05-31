import React, { createContext, useState, useEffect } from 'react';
import { loginUser, registerUser } from '../api/authApi';
import useLocalStorage from '../hooks/useLocalStorage';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useLocalStorage('wanderlog_session', null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Clear any login/signup error
  const clearError = () => setError(null);

  /**
   * Action: Log In
   */
  const login = async (email, password) => {
    setLoading(true);
    setError(null);
    try {
      // Guest Mode bypass to allow public access without registration limits
      if (email.toLowerCase() === 'guest@wanderlog.com') {
        setSession({
          email: 'guest@wanderlog.com',
          token: 'guest_dummy_token_12345',
        });
        return true;
      }

      const data = await loginUser(email, password);
      // Store user email and token in session state
      setSession({
        email,
        token: data.token,
      });
      return true;
    } catch (err) {
      setError(err.message || 'An error occurred during sign in.');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Action: Register / Sign Up
   */
  const signup = async (email, password) => {
    setLoading(true);
    setError(null);
    try {
      const data = await registerUser(email, password);
      // Automatically log in user after successful signup
      setSession({
        email,
        token: data.token,
        userId: data.id,
      });
      return true;
    } catch (err) {
      setError(err.message || 'An error occurred during registration.');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Action: Log Out
   */
  const logout = () => {
    setSession(null);
    setError(null);
  };

  const value = {
    user: session ? { email: session.email } : null,
    token: session ? session.token : null,
    isAuthenticated: !!session,
    loading,
    error,
    login,
    signup,
    logout,
    clearError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export default AuthContext;
