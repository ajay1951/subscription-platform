import React, { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const GuestRoute = () => {
  const { isAuthenticated, user, loading } = useContext(AuthContext);

  if (loading) {
    return null; // Display nothing while we determine auth state
  }

  // If the user is authenticated, redirect them away from the guest pages
  if (isAuthenticated) {
    // Be smart about the redirect: send admins to their dashboard, users to theirs
    if (user && user.role === 'admin') {
      return <Navigate to="/admin/dashboard" replace />;
    }
    return <Navigate to="/dashboard" replace />;
  }

  // If the user is not authenticated (is a guest), show the requested page (Login/Register)
  return <Outlet />;
};

export default GuestRoute;