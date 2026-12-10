import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: { 'Content-Type': 'application/json' }
});

// Attach token from whichever storage has it
api.interceptors.request.use((config) => {
  const token =
    localStorage.getItem('sc_token') ||
    sessionStorage.getItem('sc_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Handle 401 globally
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('sc_token');
      localStorage.removeItem('sc_user');
      sessionStorage.removeItem('sc_token');
      sessionStorage.removeItem('sc_user');
      if (!window.location.pathname.startsWith('/login')) {
        window.location.href = '/login';
      }
    }
    return Promise.reject(err);
  }
);

export const UPLOADS_URL = import.meta.env.VITE_UPLOADS_URL || 'http://localhost:5000';
export default api;