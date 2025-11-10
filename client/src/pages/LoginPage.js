import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const LoginPage = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const { email, password } = formData;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await axios.post(`${process.env.REACT_APP_API_BASE_URL}/api/auth/login`, formData);
      const user = await login(res.data.token);
      if (user && user.role === 'admin') {
        navigate('/admin/dashboard');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      const errorMessage = err.response?.data?.msg || 'Authentication Failed. Check System Logs.';
      setError(errorMessage);
      setLoading(false);
    }
  };

  // No CSS changes needed here as the styles are in App.css
  // The futuristicStyles block can be removed if you have App.css fully implemented.

  return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="futuristic-card" style={{ maxWidth: '450px', width: '100%' }}> {/* Use futuristic-card for the panel */}
        <h1 style={{ fontFamily: 'var(--font-primary)', textAlign: 'center', marginBottom: '30px' }}>// AUTHENTICATE //</h1>
        
        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          {/* --- THESE ARE THE CORRECTED CLASS NAMES --- */}
          <div className="futuristic-form-group">
            <label htmlFor="email" className="futuristic-form-label">Neural Interface ID (Email)</label>
            <input
              type="email"
              id="email"
              name="email"
              className="futuristic-input"
              value={email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="futuristic-form-group">
            <label htmlFor="password" className="futuristic-form-label">Passkey</label>
            <input
              type="password"
              id="password"
              name="password"
              className="futuristic-input"
              value={password}
              onChange={handleChange}
              required
            />
          </div>
          <button type="submit" className="futuristic-button" disabled={loading} style={{marginTop: '10px'}}>
            {loading ? <div className="loader" style={{width: '20px', height: '20px', borderTop: '2px solid var(--background-dark)'}}></div> : 'Establish Connection'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '25px', fontSize: '0.9rem' }}>
          <p>No active credentials? <Link to="/register">Initiate Registration Protocol</Link></p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;