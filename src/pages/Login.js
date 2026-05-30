import React, { useState } from 'react';
import { verifyPassword } from '../utils/auth';
import './ResumeLogin.css';

const Login = ({ onLogin, onNavigateToRegister }) => {
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoginError('');

    const usersRaw = localStorage.getItem('rb_users');
    const users = usersRaw ? JSON.parse(usersRaw) : [];
    const user = users.find((u) => u.email === loginEmail);

    if (user && (await verifyPassword(loginPassword, user.password))) {
      onLogin({ email: user.email, name: user.name });
    } else {
      setLoginError('Invalid credentials');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-single">
        <div className="auth-container auth-card auth-animate">
          <h2>Login</h2>

          <form onSubmit={handleLoginSubmit} className="auth-form">
            {loginError && <div className="auth-error">{loginError}</div>}

            <label>Email</label>
            <input
              type="email"
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
              required
            />

            <label>Password</label>
            <input
              type="password"
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
              required
            />

            <button className="gradient-btn" type="submit">
              Login
            </button>
          </form>

          <div className="auth-help auth-help-center">
            <span>Don't have an account?</span>
            <button
              type="button"
              className="auth-link"
              onClick={onNavigateToRegister}
            >
              Create Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;


