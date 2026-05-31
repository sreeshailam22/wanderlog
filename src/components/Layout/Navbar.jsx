import React, { useState, useEffect } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Globe, Compass, Heart, Sun, Moon, LogOut, User, Menu, X } from 'lucide-react';

export function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  
  // Theme state
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('wanderlog_theme');
    if (saved) {
      return saved === 'dark';
    }
    // Fallback to system preferences
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Mobile menu state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Apply theme class
  useEffect(() => {
    if (isDark) {
      document.body.classList.add('dark-theme');
      localStorage.setItem('wanderlog_theme', 'dark');
    } else {
      document.body.classList.remove('dark-theme');
      localStorage.setItem('wanderlog_theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar-container glass-panel">
      <div className="navbar-content">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <Globe className="logo-icon animate-pulse-glow" size={28} />
          <span className="logo-text">Wander<span>Log</span></span>
        </Link>

        {/* Desktop Nav Items */}
        <div className="navbar-desktop-menu">
          <NavLink 
            to="/explore" 
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            <Compass size={18} />
            <span>Explore</span>
          </NavLink>
          <NavLink 
            to="/bucket-list" 
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            <Heart size={18} />
            <span>Bucket List</span>
          </NavLink>
        </div>

        {/* Right side controls */}
        <div className="navbar-controls">
          {/* Theme Toggle */}
          <button onClick={toggleTheme} className="theme-toggle-btn" aria-label="Toggle Theme">
            {isDark ? <Sun size={20} className="theme-icon sun" /> : <Moon size={20} className="theme-icon moon" />}
          </button>

          {/* User Badge & Logout */}
          {user && (
            <div className="user-profile-badge">
              <div className="profile-pill">
                <User size={16} />
                <span className="profile-email">{user.email}</span>
              </div>
              <button onClick={handleLogout} className="logout-btn" title="Log Out">
                <LogOut size={18} />
              </button>
            </div>
          )}

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className="mobile-menu-toggle"
            aria-label="Toggle Mobile Menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-drawer glass-panel animate-fade-in">
          <div className="mobile-drawer-content">
            <NavLink 
              to="/explore" 
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
            >
              <Compass size={20} />
              <span>Explore</span>
            </NavLink>
            <NavLink 
              to="/bucket-list" 
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
            >
              <Heart size={20} />
              <span>Bucket List</span>
            </NavLink>
            
            {user && (
              <div className="mobile-user-section">
                <div className="mobile-profile-pill">
                  <User size={16} />
                  <span>{user.email}</span>
                </div>
                <button onClick={() => { setMobileMenuOpen(false); handleLogout(); }} className="btn btn-outline mobile-logout-btn">
                  <LogOut size={18} />
                  <span>Log Out</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
export default Navbar;
