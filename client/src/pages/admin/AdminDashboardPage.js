import React, { useState, useEffect, useContext } from 'react';
// --- CHANGE 1: Import the 'Link' component ---
import { Link } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';

const AdminDashboardPage = () => {
  const { token } = useContext(AuthContext);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const config = { headers: { 'x-auth-token': token } };
        const res = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/admin/stats`, config);
        setStats(res.data);
        setLoading(false);
      } catch (err) {
        console.error('Failed to fetch admin stats', err);
        setLoading(false);
      }
    };
    if (token) {
      fetchStats();
    }
  }, [token]);

  // Styles can be moved to App.css if preferred
  const adminStyles = `
    .admin-container { max-width: 1200px; margin: 40px auto; padding: 20px; }
    .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 30px; }
    .stat-card { background: var(--card-bg); border: 1px solid var(--border-color); border-radius: 8px; padding: 25px; }
    .stat-card h3 { color: var(--primary-glow); margin-bottom: 15px; }
    .stat-card .stat-number { font-size: 3rem; font-family: 'Orbitron'; font-weight: 700; color: #fff; }
    .stat-card .stat-breakdown { margin-top: 15px; font-size: 0.9rem; opacity: 0.8; }
  `;

  if (loading) return <div className="loader"></div>;

  return (
    <>
      <style>{adminStyles}</style>
      <div className="admin-container">
        <h1 style={{ textAlign: 'center', marginBottom: '40px' }}>// ADMIN CONTROL MATRIX //</h1>
        {stats && (
          <div className="stats-grid">
            <div className="stat-card">
              <h3>Total Operators</h3>
              <p className="stat-number">{stats.totalUsers}</p>
              
              {/* --- CHANGE 2: Add the Link component here --- */}
              <Link to="/admin/users" style={{ textDecoration: 'none', color: 'var(--primary-glow)', marginTop: '15px', display: 'block', fontWeight: 'bold' }}>
                View Operator List →
              </Link>

            </div>
            <div className="stat-card">
              <h3>Protocol Distribution</h3>
              <p className="stat-number">{stats.subscriptionCounts.premium}</p>
              <div className="stat-breakdown">
                <p>Architect (Premium): {stats.subscriptionCounts.premium}</p>
                <p>Cypher (Basic): {stats.subscriptionCounts.basic}</p>
                <p>Void Walker (Free): {stats.subscriptionCounts.free}</p>
              </div>
            </div>
            {/* Add more stat cards here later */}
          </div>
        )}
      </div>
    </>
  );
};

export default AdminDashboardPage;