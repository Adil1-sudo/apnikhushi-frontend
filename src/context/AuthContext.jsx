import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/client';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load saved session on first render — check both storages
  useEffect(() => {
    const token = localStorage.getItem('sc_token') || sessionStorage.getItem('sc_token');
    const savedUser = localStorage.getItem('sc_user') || sessionStorage.getItem('sc_user');
    if (token && savedUser) {
      try { setUser(JSON.parse(savedUser)); } catch (_) {}
    }
    setLoading(false);
  }, []);

  /**
   * @param {string} email
   * @param {string} password
   * @param {boolean} rememberMe - if true, persists in localStorage; else sessionStorage
   */
  const login = async (email, password, rememberMe = false) => {
    const { data } = await api.post('/auth/login', { email, password });

    // Clear both storages first to avoid stale state
    localStorage.removeItem('sc_token');
    localStorage.removeItem('sc_user');
    sessionStorage.removeItem('sc_token');
    sessionStorage.removeItem('sc_user');

    const storage = rememberMe ? localStorage : sessionStorage;
    storage.setItem('sc_token', data.token);
    storage.setItem('sc_user', JSON.stringify(data.user));

    setUser(data.user);
    return data.user;
  };

  const logout = () => {
    localStorage.removeItem('sc_token');
    localStorage.removeItem('sc_user');
    sessionStorage.removeItem('sc_token');
    sessionStorage.removeItem('sc_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, setUser, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
};