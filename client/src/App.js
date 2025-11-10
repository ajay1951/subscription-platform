import React from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';

// --- Import All Page Components ---
import HomePage from './pages/HomePage';
import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import PricingPage from './pages/PricingPage';
import ProfilePage from './pages/ProfilePage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminUserListPage from './pages/admin/AdminUserListPage';

// --- Import Layout & Route Guard Components ---
import Navbar from './components/Navbar';
import AdminRoute from './components/AdminRoute';
import UserRoute from './components/UserRoute';
import GuestRoute from './components/GuestRoute';
import PrivateRoute from './components/PrivateRoute'; // <-- Ensure this is imported

// --- Import Global State Provider ---
import { AuthContext, AuthProvider } from './context/AuthContext';

// --- Import Global Styles ---
import './App.css';

function App() {
  return (
    <Router>
      <Navbar />
      <div className="App-content">
        <Routes>
          {/* --- Guest-Only Routes --- */}
          <Route element={<GuestRoute />}>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
          </Route>

          {/* --- Publicly Accessible Route --- */}
          <Route path="/" element={<HomePage />} />

          {/* --- NEW: Protected Routes for ANY Logged-In User --- */}
          <Route element={<PrivateRoute />}>
            {/* The Profile Page is now here, accessible by both users and admins */}
            <Route path="/profile" element={<ProfilePage />} />
          </Route>

          {/* --- Protected User-Only Routes --- */}
          <Route element={<UserRoute />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            {/* The profile route has been moved out of here */}
          </Route>

          {/* --- Protected Admin-Only Routes --- */}
          <Route element={<AdminRoute />}>
            <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
            <Route path="/admin/users" element={<AdminUserListPage />} />
          </Route>
          
          {/* --- Fallback Route --- */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

const AppWithAuthProvider = () => (
  <AuthProvider>
    <App />
  </AuthProvider>
);

export default AppWithAuthProvider;