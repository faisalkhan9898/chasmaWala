import axios from 'axios';

const resolveApiBaseUrl = () => {
  const rawUrl = (import.meta.env.VITE_API_URL || '').trim();
  if (!rawUrl) return '/api';
  const cleaned = rawUrl.replace(/\/+$/, '');
  return cleaned.endsWith('/api') ? cleaned : `${cleaned}/api`;
};

export const API_BASE_URL = resolveApiBaseUrl();
export const API_ORIGIN = API_BASE_URL.startsWith('http')
  ? API_BASE_URL.replace(/\/api$/, '')
  : '';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000,
});

// Attach JWT token to requests if available
api.interceptors.request.use((config) => {
  const userInfo = localStorage.getItem('cw_user');
  if (userInfo) {
    try {
      const parsed = JSON.parse(userInfo);
      if (parsed.token) {
        config.headers.Authorization = `Bearer ${parsed.token}`;
      }
    } catch (e) {
      console.error('Error parsing cw_user token', e);
    }
  }
  return config;
});

export default api;
