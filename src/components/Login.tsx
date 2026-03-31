import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bus, Mail, Lock, AlertCircle } from 'lucide-react';
import { useBus } from '../context/BusContext';
import './Login.css';

const Login = () => {
  const navigate = useNavigate();
  const { setRole } = useBus();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const identifyRole = (email: string) => {
    const emailLower = email.toLowerCase();
    if (emailLower.startsWith('admin')) return 'admin';
    if (emailLower.startsWith('driver')) return 'driver';
    if (emailLower.startsWith('student')) return 'student';
    if (emailLower.startsWith('parent')) return 'parent';
    if (emailLower.startsWith('staff')) return 'staff';
    return null;
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const role = identifyRole(email);
    
    if (!role) {
      setError('Invalid email format. Use admin@, driver1@, student1@, etc.');
      return;
    }

    if (password !== '123456789') {
      setError('Incorrect password. Default: 123456789');
      return;
    }

    console.log('Logging in as:', role, 'with email:', email);
    setRole(role);
    navigate(`/${role}`);
  };

  return (
    <div className="login-container">
      <div className="login-card glass-panel">
        <div className="login-header">
          <div className="logo-box">
            <Bus size={36} color="white" />
          </div>
          <h1 className="animate-fade">SmartTrack</h1>
          <p className="animate-fade" style={{ animationDelay: '0.1s' }}>University Fleet Management</p>
        </div>

        <form onSubmit={handleLogin} className="login-form">
          {error && (
            <div className="badge badge-danger" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem', marginBottom: '0.5rem', borderRadius: 'var(--radius-md)', textTransform: 'none' }}>
              <AlertCircle size={16} />
              <span>{error}</span>
            </div>
          )}
          
          <div className="form-group animate-fade" style={{ animationDelay: '0.2s' }}>
            <label htmlFor="email">Institute Email</label>
            <div className="input-wrapper">
              <Mail className="input-icon" size={18} />
              <input
                type="email"
                id="email"
                placeholder="e.g. driver1@college.net"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group animate-fade" style={{ animationDelay: '0.3s' }}>
            <div className="label-row">
              <label htmlFor="password">Password</label>
              <a href="#" className="forgot-link">Forgot?</a>
            </div>
            <div className="input-wrapper">
              <Lock className="input-icon" size={18} />
              <input
                type="password"
                id="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary login-btn animate-fade" style={{ animationDelay: '0.4s' }}>
            Sign In
          </button>
        </form>

        <div className="login-footer animate-fade" style={{ animationDelay: '0.5s' }}>
          <p>Role automatically detected from email prefix.</p>
          <p style={{ marginTop: '0.5rem' }}>Need help? <a href="#">Contact IT Admin</a></p>
        </div>
      </div>
    </div>
  );
};

export default Login;
