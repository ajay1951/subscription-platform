import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext'; // Make sure this path is correct

const DashboardPage = () => {
  // --- STATE MANAGEMENT ---
  const [content, setContent] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // --- CONTEXT & NAVIGATION ---
  const { token, user, logout } = useContext(AuthContext); // Assuming user object is available from context
  const navigate = useNavigate();

  // --- DATA FETCHING ---
  useEffect(() => {
    // Prevents running on initial mount if token isn't ready
    if (!token) {
      setLoading(false);
      setError('Authorization failed. Please log in.');
      return;
    }

    const fetchContent = async () => {
      setLoading(true);
      try {
        const config = {
          headers: { 'x-auth-token': token },
        };
        const res = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/content`, config);
        setContent(res.data);
        setError('');
      } catch (err) {
        console.error('Content Fetch Error:', err.response ? err.response.data : err.message);
        setError('Failed to sync with Aetherium data streams. Connection unstable.');
        if (err.response && err.response.status === 401) {
            // If token is invalid, log the user out
            handleLogout();
        }
      } finally {
        setLoading(false);
      }
    };

    fetchContent();
  }, [token]); // Re-run effect if the token changes

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // --- MOCK USER DATA (if not provided by context) ---
  const currentUser = user || { name: 'Operator', subscription: { status: 'premium' } };


  // --- STYLING ---
  // Using embedded styles for a self-contained component
  const futuristicStyles = `
    @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700&family=Rajdhani:wght@300;500;700&display=swap');

    :root {
      --primary-glow: #00ddff;
      --secondary-glow: #ff00ff;
      --error-glow: #ff4d4d;
      --background-dark: #070914;
      --text-color: #d0e1ff;
      --card-bg: rgba(15, 23, 42, 0.7);
      --border-color: rgba(0, 221, 255, 0.3);
    }

    .dashboard-container {
      background-color: var(--background-dark);
      color: var(--text-color);
      font-family: 'Rajdhani', sans-serif;
      min-height: 100vh;
      padding: 40px;
      position: relative;
    }

    /* Animated background grid */
    .dashboard-container::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-image: 
            linear-gradient(var(--border-color) 1px, transparent 1px), 
            linear-gradient(to right, var(--border-color) 1px, transparent 1px);
        background-size: 50px 50px;
        opacity: 0.1;
        animation: pan-grid 60s linear infinite;
    }

    @keyframes pan-grid {
        0% { background-position: 0 0; }
        100% { background-position: 500px 500px; }
    }
    
    .dashboard-grid {
        display: grid;
        grid-template-columns: 280px 1fr;
        gap: 40px;
        position: relative;
        z-index: 1;
    }

    /* --- SIDE PANEL --- */
    .side-panel {
        background: var(--card-bg);
        border: 1px solid var(--border-color);
        border-radius: 8px;
        padding: 20px;
        backdrop-filter: blur(10px);
        height: fit-content;
    }

    .side-panel h2 {
        font-family: 'Orbitron', sans-serif;
        font-size: 1.5rem;
        margin: 0 0 10px 0;
        color: #fff;
    }
    .side-panel .user-name {
        font-weight: 700;
        color: var(--primary-glow);
    }
    .side-panel .status {
        font-size: 1rem;
        text-transform: uppercase;
        letter-spacing: 2px;
        margin-bottom: 25px;
        padding: 4px 8px;
        display: inline-block;
        border: 1px solid var(--secondary-glow);
        color: var(--secondary-glow);
    }
    .side-panel hr {
        border: 0;
        border-top: 1px solid var(--border-color);
        margin: 20px 0;
    }
    .logout-button {
        width: 100%;
        background: transparent;
        border: 1px solid var(--error-glow);
        color: var(--error-glow);
        padding: 10px;
        font-family: 'Orbitron', sans-serif;
        cursor: pointer;
        transition: all 0.3s ease;
    }
    .logout-button:hover {
        background: var(--error-glow);
        color: var(--background-dark);
        box-shadow: 0 0 15px var(--error-glow);
    }

    /* --- CONTENT AREA --- */
    .content-area {
        min-height: 500px;
    }
    .content-area h1 {
        font-family: 'Orbitron', sans-serif;
        font-size: 2.5rem;
        margin: 0 0 30px 0;
        text-shadow: 0 0 5px var(--primary-glow);
    }

    /* --- LOADER --- */
    .loader-container { text-align: center; padding: 50px; }
    .loader {
        border: 4px solid var(--border-color);
        border-top: 4px solid var(--primary-glow);
        border-radius: 50%;
        width: 50px;
        height: 50px;
        animation: spin 1s linear infinite;
        margin: 0 auto 20px;
    }
    @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }

    /* --- CONTENT CARDS --- */
    .content-card {
        background: var(--card-bg);
        border: 1px solid var(--border-color);
        padding: 25px;
        margin-bottom: 20px;
        border-radius: 4px;
        animation: fadeIn 0.5s ease forwards;
        opacity: 0;
    }
    @keyframes fadeIn { to { opacity: 1; } }

    .card-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 15px;
    }
    .card-header h3 {
        font-family: 'Orbitron', sans-serif;
        font-size: 1.4rem;
        margin: 0;
        color: #fff;
    }
    .access-level {
        background: var(--border-color);
        color: var(--primary-glow);
        padding: 4px 10px;
        font-size: 0.8rem;
        border-radius: 15px;
        text-transform: uppercase;
    }
    .content-card p {
        font-size: 1rem;
        line-height: 1.7;
        opacity: 0.8;
    }
  `;

  // --- RENDER LOGIC ---
  const renderContent = () => {
    if (loading) {
      return (
        <div className="loader-container">
          <div className="loader"></div>
          <p>Initializing Neural Sync...</p>
        </div>
      );
    }

    if (error) {
      return <p style={{ color: 'var(--error-glow)' }}>{error}</p>;
    }

    if (content.length === 0) {
        return <p>No data streams available for your current access level.</p>
    }

    return content.map((item, index) => (
      <div key={item._id} className="content-card" style={{ animationDelay: `${index * 0.1}s` }}>
        <div className="card-header">
          <h3>{item.title}</h3>
          <span className="access-level">{item.accessLevel}</span>
        </div>
        <p>{item.body}</p>
      </div>
    ));
  };


  return (
    <>
      <style>{futuristicStyles}</style>
      <div className="dashboard-container">
        <div className="dashboard-grid">
          <aside className="side-panel">
            <h2>Interface</h2>
            <p className="user-name">{currentUser.name}</p>
            <p className="status">{currentUser.subscription.status} Access</p>
            <hr />
            <button onClick={handleLogout} className="logout-button">
              Terminate Session
            </button>
          </aside>
          
          <main className="content-area">
            <h1>Data Stream</h1>
            {renderContent()}
          </main>
        </div>
      </div>
    </>
  );
};

export default DashboardPage;