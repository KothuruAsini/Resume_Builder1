import React, { useState } from 'react';
import { hashPassword } from '../utils/auth';
import './ResumeLogin.css';


const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Register = ({ onRegister, onNavigateToLogin }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const validate = () => {
    if (!name.trim()) return 'Full name is required';
    if (!emailRegex.test(email)) return 'Enter a valid email';
    if (password.length < 8) return 'Password must be at least 8 characters';
    if (password !== confirm) return 'Passwords do not match';
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const v = validate();
    if (v) {
      setError(v);
      return;
    }

    const usersRaw = localStorage.getItem('rb_users');
    const users = usersRaw ? JSON.parse(usersRaw) : [];
    if (users.find((u) => u.email === email)) {
      setError('Email already registered');
      return;
    }

    const hashed = await hashPassword(password);
    const newUser = { name, email, password: hashed };
    users.push(newUser);
    localStorage.setItem('rb_users', JSON.stringify(users));

    setSuccess('Account created successfully. Please login.');

    // Keep your existing auth flow, but also follow the requirement:
    // auto-redirect to login page.
    if (typeof onRegister === 'function') {
      onRegister({ email, name });
    }

    setTimeout(() => {
      if (typeof onNavigateToLogin === 'function') onNavigateToLogin();
    }, 1200);
  };

  return (
    <div className="auth-page">
      <div className="auth-single">
        <div className="auth-container auth-card auth-animate">
          <h2>Register</h2>

          <form onSubmit={handleSubmit} className="auth-form">
            {error && <div className="auth-error">{error}</div>}
            {success && <div className="auth-success">{success}</div>}

            <label>Full Name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} required />

            <label>Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />

            <label>Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />

            <label>Confirm Password</label>
            <input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} required />

            <button className="gradient-btn" type="submit">Create Account</button>
          </form>

          <div className="auth-help auth-help-center">
            <span>Already have an account?</span>
            <button type="button" className="auth-link" onClick={onNavigateToLogin}>
              Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};


export default Register;
