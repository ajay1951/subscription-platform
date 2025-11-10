import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      const storedToken = localStorage.getItem('token');
      if (storedToken) {
        axios.defaults.headers.common['x-auth-token'] = storedToken;
        try {
          const res = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/profile/me`);
          setUser(res.data);
          setIsAuthenticated(true);
        } catch (err) {
          // If the stored token is old or invalid, perform a cleanup
          localStorage.removeItem('token');
          delete axios.defaults.headers.common['x-auth-token'];
        }
      }
      setLoading(false);
    };
    loadUser();
  }, []); // Note: An empty dependency array means this runs only once on app mount

  const login = async (newToken) => {
    localStorage.setItem('token', newToken);
    axios.defaults.headers.common['x-auth-token'] = newToken;
    try {
      const res = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/profile/me`);
      setUser(res.data);
      setIsAuthenticated(true);
      setToken(newToken);
      return res.data;
    } catch (err) {
      console.error('Failed to load user after login', err);
      return null;
    }
  };

  // --- THIS IS THE CORRECTED LOGOUT FUNCTION ---
  const logout = () => {
    // 1. Remove the token from persistent storage
    localStorage.removeItem('token');

    // 2. Remove the authorization header from future axios requests
    delete axios.defaults.headers.common['x-auth-token'];

    // 3. Update the application's live state to reflect the user is gone
    setToken(null);
    setUser(null);
    setIsAuthenticated(false);
  };

  const value = { token, user, isAuthenticated, loading, login, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
