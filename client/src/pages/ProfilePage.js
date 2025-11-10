import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const ProfilePage = () => {
  const { token } = useContext(AuthContext);
  const [user, setUser] = useState(null);
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(''); // For success/error messages

  useEffect(() => {
    const fetchUserProfile = async () => {
      if (token) {
        try {
          const config = { headers: { 'x-auth-token': token } };
          const res = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/profile/me`, config);
          setUser(res.data);
          setName(res.data.name);
          setLoading(false);
        } catch (err) {
          console.error('Failed to fetch user profile', err);
          setLoading(false);
        }
      }
    };
    fetchUserProfile();
  }, [token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
        const config = { headers: { 'x-auth-token': token } };
        const body = { name };
        const res = await axios.put(`${process.env.REACT_APP_API_BASE_URL}/api/profile/me`, body, config);
        setUser(res.data); // Update user state with new data from server
        setMessage('Operator Tag updated successfully!');
    } catch (err) {
        setMessage('Update failed. Please try again.');
        console.error('Profile update error', err);
    }
  };

  if (loading) {
    return <div className="loader-container"><div className="loader"></div><p>Loading Profile Matrix...</p></div>;
  }

  if (!user) {
    return <p>Could not load user profile.</p>;
  }

  // --- STYLING (Embedded for simplicity) ---
  const profileStyles = `
    .profile-container {
        max-width: 900px;
        margin: 60px auto;
        padding: 40px;
        position: relative;
    }
    .profile-grid {
        display: grid;
        grid-template-columns: 1fr 2fr;
        gap: 40px;
    }
    .profile-info-card, .profile-edit-card {
        background: var(--card-bg);
        border: 1px solid var(--border-color);
        border-radius: 8px;
        padding: 30px;
        backdrop-filter: blur(10px);
    }
    .profile-info-card h3 {
        font-family: 'Orbitron', sans-serif;
        color: var(--primary-glow);
        margin-bottom: 25px;
    }
    .info-item {
        margin-bottom: 20px;
    }
    .info-label {
        font-size: 0.9rem;
        text-transform: uppercase;
        letter-spacing: 1px;
        color: var(--text-color-muted);
    }
    .info-value {
        font-size: 1.1rem;
        font-weight: 500;
        color: var(--text-color);
    }
    .status-badge {
        display: inline-block;
        padding: 5px 12px;
        border-radius: 20px;
        font-family: 'Orbitron', sans-serif;
        text-transform: uppercase;
        font-size: 0.8rem;
    }
    .status-premium {
        background: var(--premium-glow);
        color: var(--background-dark);
    }
    .status-basic {
        background: var(--secondary-glow);
        color: var(--background-dark);
    }
    .status-free {
        background: var(--border-color);
        color: var(--text-color);
    }
    .message {
        text-align: center;
        margin-top: 20px;
        color: var(--success-glow);
    }
  `;

  return (
    <>
      <style>{profileStyles}</style>
      <div className="profile-container">
        <h1 style={{ textAlign: 'center', marginBottom: '40px' }}>// OPERATOR PROFILE //</h1>
        <div className="profile-grid">
          <div className="profile-info-card">
            <h3>Identity Matrix</h3>
            <div className="info-item">
              <p className="info-label">Operator Tag</p>
              <p className="info-value">{user.name}</p>
            </div>
            <div className="info-item">
              <p className="info-label">Neural Interface ID</p>
              <p className="info-value">{user.email}</p>
            </div>
            <div className="info-item">
              <p className="info-label">Access Protocol</p>
              <p className={`info-value status-badge status-${user.subscription.status}`}>
                {user.subscription.status}
              </p>
            </div>
          </div>
          <div className="profile-edit-card">
            <h3>Update Credentials</h3>
            <form onSubmit={handleSubmit} className="futuristic-form">
              <div className="futuristic-form-group">
                <label htmlFor="name" className="futuristic-form-label">Operator Tag (Name)</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="futuristic-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="futuristic-button">
                Commit Changes
              </button>
              {message && <p className="message">{message}</p>}
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProfilePage;