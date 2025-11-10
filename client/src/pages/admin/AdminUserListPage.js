import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';

const AdminUserListPage = () => {
  const { token } = useContext(AuthContext);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const config = { headers: { 'x-auth-token': token } };
        const res = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/admin/users`, config);
        setUsers(res.data);
        setLoading(false);
      } catch (err) {
        console.error('Failed to fetch users', err);
        setLoading(false);
      }
    };
    if (token) {
      fetchUsers();
    }
  }, [token]);

  // Styles for the futuristic table
  const tableStyles = `
    .user-table-container {
      background: var(--card-bg);
      border: 1px solid var(--border-color);
      border-radius: 8px;
      padding: 30px;
      margin-top: 40px;
    }
    .user-table {
      width: 100%;
      border-collapse: collapse;
    }
    .user-table th, .user-table td {
      padding: 15px;
      text-align: left;
      border-bottom: 1px solid var(--border-color);
    }
    .user-table th {
      font-family: 'Orbitron', sans-serif;
      color: var(--primary-glow);
      text-transform: uppercase;
      font-size: 0.9rem;
    }
    .user-table td {
      font-size: 1rem;
    }
    .user-table tbody tr:hover {
      background-color: rgba(0, 221, 255, 0.05);
    }
    .status-badge {
      display: inline-block;
      padding: 5px 12px;
      border-radius: 20px;
      font-family: 'Orbitron', sans-serif;
      text-transform: uppercase;
      font-size: 0.8rem;
    }
    .status-premium { background: var(--premium-glow); color: var(--background-dark); }
    .status-basic { background: var(--secondary-glow); color: var(--background-dark); }
    .status-free { background: var(--border-color); color: var(--text-color); }
  `;

  if (loading) return <div className="loader"></div>;

  return (
    <>
      <style>{tableStyles}</style>
      <div className="admin-container">
        <h1 style={{ textAlign: 'center' }}>// OPERATOR DATABASE //</h1>
        <div className="user-table-container">
          <table className="user-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Subscription</th>
                <th>Role</th>
                <th>Registered</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user._id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>
                    <span className={`status-badge status-${user.subscription.status}`}>
                      {user.subscription.status}
                    </span>
                  </td>
                  <td>{user.role}</td>
                  <td>{new Date(user.register_date).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default AdminUserListPage;