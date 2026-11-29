import axios from 'axios';

// Use Vite proxy in dev (/api -> http://localhost:5000/api)
// In production, set VITE_API_URL to your deployed backend URL
const BASE_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor — attach JWT token to every request
api.interceptors.request.use(
  (config) => {
    // Read token from Zustand-persisted localStorage key
    const authData = localStorage.getItem('solemate-auth');
    if (authData) {
      try {
        const { state } = JSON.parse(authData);
        if (state?.token) {
          config.headers.Authorization = `Bearer ${state.token}`;
        }
      } catch {
        // Corrupted storage — skip
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor — handle 401 globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear auth and redirect to login
      localStorage.removeItem('solemate-auth');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
