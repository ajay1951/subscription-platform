import React, { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const UserRoute = () => {
  const { isAuthenticated, user, loading } = useContext(AuthContext);

  if (loading) {
    return null; // Or a loading spinner while we check the user's role
  }

  // Check if the user is authenticated AND has the 'user' role.
  if (isAuthenticated && user.role === 'user') {
    return <Outlet />; // If they are a regular user, show the requested page
  }

  // If they are an admin, redirect them to their own dashboard
  if (isAuthenticated && user.role === 'admin') {
    return <Navigate to="/admin/dashboard" replace />;
  }
  
  // If they aren't authenticated at all, send them to login
  return <Navigate to="/login" replace />;
};

export default UserRoute;