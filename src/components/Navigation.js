import React, { useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import './Navigation.css';

const Navigation = ({ onNavigate, currentPage, isAuthenticated, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNavClick = (page) => {
    onNavigate(page);
    setIsMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo" onClick={() => handleNavClick('home')}>
          <span className="logo-icon">✨</span>
          <span className="logo-text">
            AI<span className="gradient-text">Resume</span>
          </span>
        </div>

        <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <a 
            className={`nav-link ${currentPage === 'home' ? 'active' : ''}`}
            onClick={() => handleNavClick('home')}
          >
            Home
          </a>
          <a className="nav-link" href="#features">
            Features
          </a>
          <a className="nav-link" href="#templates">
            Templates
          </a>
        </div>

        <div className="auth-actions">
          {isAuthenticated ? (
            <>
              <button className="nav-btn gradient-btn" onClick={() => handleNavClick('builder')}>
                Build Resume
              </button>
              <button className="nav-btn outline-btn" onClick={onLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <button className="nav-btn gradient-btn" onClick={() => handleNavClick('login')}>
                Login
              </button>
              <button className="nav-btn gradient-btn register-btn" onClick={() => handleNavClick('register')}>
                Register
              </button>
            </>
          )}
        </div>

        <div 
          className="hamburger"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <FiX /> : <FiMenu />}
        </div>
      </div>

      {isMenuOpen && (
        <div className="nav-menu-mobile">
          <a 
            className="nav-link-mobile"
            onClick={() => handleNavClick('home')}
          >
            Home
          </a>
          <a className="nav-link-mobile" href="#features">
            Features
          </a>
          <a className="nav-link-mobile" href="#templates">
            Templates
          </a>
          <div className="auth-actions-mobile">
            {isAuthenticated ? (
              <>
                <button className="nav-btn gradient-btn" onClick={() => handleNavClick('builder')}>
                  Build Resume
                </button>
                <button className="nav-btn outline-btn" onClick={onLogout}>
                  Logout
                </button>
              </>
            ) : (
              <>
                <button className="nav-btn gradient-btn" onClick={() => handleNavClick('login')}>
                  Login
                </button>
                <button className="nav-btn gradient-btn register-btn" onClick={() => handleNavClick('register')}>
                  Register
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
