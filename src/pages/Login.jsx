import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      setError('');
      setLoading(true);
      await login(email, password);
      navigate('/portal');
    } catch (err) {
      setError('Failed to log in. Check credentials.');
      console.error(err);
    }
    setLoading(false);
  }

  return (
    <div className="login-page">
      <div className="login-left">
        {/* Background handled by CSS */}
      </div>
      <div className="login-right">
        <div className="login-card">
          <h2 className="login-title">Login</h2>
          
          {error && <div className="error-alert">{error}</div>}
          
          <form onSubmit={handleSubmit} className="login-form">
            <div className="input-pill">
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address"
                required 
              />
            </div>
            
            <div className="input-pill">
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                required 
              />
              <a href="#" className="signup-link">Sign up</a>
            </div>

            <button disabled={loading} type="submit" className="login-btn-red">
              {loading ? 'Logging in...' : 'Log In'}
            </button>
          </form>

          <a href="#" className="forgot-password-link">Forgot Password?</a>
        </div>
      </div>
    </div>
  );
};

export default Login;
