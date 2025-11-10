import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext'; // Ensure this path is correct

const RegisterPage = () => {
  // --- STATE MANAGEMENT ---
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    password2: '', // For password confirmation
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // --- CONTEXT & NAVIGATION ---
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const { name, email, password, password2 } = formData;

  // --- EVENT HANDLERS ---
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // --- Front-end validation ---
    if (password !== password2) {
      setError('Passkeys do not match.');
      return;
    }
    if (password.length < 6) {
      setError('Passkey must be at least 6 characters.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const newUser = { name, email, password };
      const res = await axios.post(`${process.env.REACT_APP_API_BASE_URL}/api/auth/register`, newUser);
      
      // On successful registration, log the user in with the returned token
      login(res.data.token);
      navigate('/dashboard'); // Redirect to the dashboard

    } catch (err) {
      // Use the specific error message from the backend if available
      const errorMessage = err.response && err.response.data && (err.response.data.msg || (err.response.data.errors && err.response.data.errors[0].msg))
        ? (err.response.data.msg || err.response.data.errors[0].msg)
        : 'Registration Protocol Failed. Anomaly Detected.';
      setError(errorMessage);
      setLoading(false);
    }
  };

  // --- STYLING (largely reused from LoginPage for consistency) ---
  const futuristicStyles = `
    @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700&family=Rajdhani:wght@300;500;700&display=swap');

    :root {
      --primary-glow: #00ddff;
      --secondary-glow: #ff00ff;
      --error-glow: #ff4d4d;
      --background-dark: #070914;
      --text-color: #d0e1ff;
      --card-bg: rgba(15, 23, 42, 0.75);
      --border-color: rgba(0, 221, 255, 0.3);
    }

    .register-container {
      background-color: var(--background-dark);
      color: var(--text-color);
      font-family: 'Rajdhani', sans-serif;
      min-height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 20px;
      position: relative;
      overflow: hidden;
    }

    .register-container::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-image: 
            linear-gradient(var(--border-color) 1px, transparent 1px), 
            linear-gradient(to right, var(--border-color) 1px, transparent 1px);
        background-size: 40px 40px;
        opacity: 0.1;
        animation: pan-grid 60s linear infinite;
    }
    @keyframes pan-grid { from { background-position: 0 0; } to { background-position: 400px 400px; } }

    .register-panel {
      position: relative;
      z-index: 1;
      width: 100%;
      max-width: 480px; /* Slightly wider for more fields */
      background: var(--card-bg);
      border: 1px solid var(--border-color);
      border-radius: 8px;
      padding: 40px;
      backdrop-filter: blur(10px);
      box-shadow: 0 0 40px rgba(0, 221, 255, 0.1);
      animation: fadeInPanel 1s ease-out;
    }
    @keyframes fadeInPanel { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }

    .panel-title {
      font-family: 'Orbitron', sans-serif;
      font-size: 2rem;
      text-align: center;
      margin: 0 0 30px 0;
      color: #fff;
      text-shadow: 0 0 10px var(--primary-glow);
    }

    .form-group {
      margin-bottom: 25px;
    }

    .form-label {
      display: block;
      margin-bottom: 8px;
      font-size: 0.9rem;
      text-transform: uppercase;
      letter-spacing: 2px;
      color: var(--primary-glow);
    }

    .form-input {
      width: 100%;
      background: rgba(0,0,0,0.3);
      border: 1px solid var(--border-color);
      padding: 12px 15px;
      color: var(--text-color);
      font-family: 'Rajdhani', sans-serif;
      font-size: 1.1rem;
      border-radius: 4px;
      transition: all 0.3s ease;
    }

    .form-input:focus {
      outline: none;
      border-color: var(--primary-glow);
      box-shadow: 0 0 15px rgba(0, 221, 255, 0.5);
    }
    
    .submit-button {
      width: 100%;
      padding: 12px;
      font-family: 'Orbitron', sans-serif;
      font-size: 1.1rem;
      letter-spacing: 2px;
      color: var(--background-dark);
      background-color: var(--primary-glow);
      border: none;
      border-radius: 4px;
      cursor: pointer;
      transition: all 0.3s ease;
    }
    
    .submit-button:hover:not(:disabled) {
      box-shadow: 0 0 20px var(--primary-glow);
      transform: scale(1.02);
    }

    .submit-button:disabled {
      background-color: rgba(0, 221, 255, 0.4);
      cursor: not-allowed;
    }

    .loader {
        border: 2px solid #f3f3f3;
        border-top: 2px solid var(--background-dark);
        border-radius: 50%;
        width: 20px;
        height: 20px;
        animation: spin 1s linear infinite;
        margin: 0 auto;
    }
    @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }

    .error-message {
      color: var(--error-glow);
      background: rgba(255, 77, 77, 0.1);
      border: 1px solid var(--error-glow);
      padding: 10px;
      border-radius: 4px;
      text-align: center;
      margin-bottom: 20px;
    }

    .redirect-link {
      text-align: center;
      margin-top: 25px;
      font-size: 0.9rem;
    }

    .redirect-link a {
      color: var(--primary-glow);
      text-decoration: none;
      font-weight: 700;
      transition: text-shadow 0.3s ease;
    }

    .redirect-link a:hover {
      text-shadow: 0 0 10px var(--primary-glow);
    }
  `;

  return (
    <>
      <style>{futuristicStyles}</style>
      <div className="register-container">
        <div className="register-panel">
          <h1 className="panel-title">// CREATE IDENTITY //</h1>
          
          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name" className="form-label">Operator Tag (Name)</label>
              <input
                type="text"
                id="name"
                name="name"
                className="form-input"
                value={name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email" className="form-label">Neural Interface ID (Email)</label>
              <input
                type="email"
                id="email"
                name="email"
                className="form-input"
                value={email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="password" className="form-label">Set Passkey</label>
              <input
                type="password"
                id="password"
                name="password"
                className="form-input"
                value={password}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="password2" className="form-label">Confirm Passkey</label>
              <input
                type="password"
                id="password2"
                name="password2"
                className="form-input"
                value={password2}
                onChange={handleChange}
                required
              />
            </div>
            <button type="submit" className="submit-button" disabled={loading}>
              {loading ? <div className="loader"></div> : 'Compile & Sync'}
            </button>
          </form>

          <div className="redirect-link">
            <p>Credentials already compiled? <Link to="/login">Access Authentication Terminal</Link></p>
          </div>
        </div>
      </div>
    </>
  );
};

export default RegisterPage;