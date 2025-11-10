import React, { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const AdminRoute = () => {
  const { isAuthenticated, user, loading } = useContext(AuthContext);

  if (loading) {
    return null; // Or a loading spinner
  }

  // Redirect if not authenticated OR if the authenticated user is not an admin
  if (!isAuthenticated || user.role !== 'admin') {
    return <Navigate to="/dashboard" replace />; // Redirect non-admins to their dashboard
  }

  return <Outlet />; // Render the admin child component
};

export default AdminRoute;