import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login'); // Redirect to login page after logout
  };

  /**
   * Renders the appropriate navigation links based on the user's role.
   */
  const renderLinks = () => {
    // If the user is not authenticated, show guest links.
    if (!isAuthenticated) {
      return (
        <>
          <li><Link to="/login">Login</Link></li>
          <li><Link to="/register">Register</Link></li>
        </>
      );
    }

    // If the user IS authenticated, check their role.
    if (user) {
      if (user.role === 'admin') {
        // --- ADMIN-ONLY LINKS ---
        return (
          <>
            <li><Link to="/admin/dashboard">Admin</Link></li>
            <li><Link to="/profile">Account</Link></li>
            <li>
              <button onClick={handleLogout} className="logout-button">Logout</button>
            </li>
          </>
        );
      } else {
        // --- REGULAR USER-ONLY LINKS ---
        return (
          <>
            <li><Link to="/dashboard">Dashboard</Link></li>
            <li><Link to="/pricing">Protocols</Link></li>
            <li><Link to="/profile">Account</Link></li>
            <li>
              <button onClick={handleLogout} className="logout-button">Logout</button>
            </li>
          </>
        );
      }
    }

    // Return nothing if user state is not yet loaded
    return null;
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <Link to="/">// AETHERIUM //</Link>
      </div>
      <ul className="nav-links">
        {renderLinks()}
      </ul>
    </nav>
  );
};

export default Navbar;