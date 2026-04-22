import axios from 'axios';

const fallbackApiBaseUrl = 'http://localhost:5000';
const configuredApiBaseUrl = import.meta.env.VITE_API_BASE_URL || fallbackApiBaseUrl;
const normalizedApiBaseUrl = configuredApiBaseUrl.replace(/\/+$/, '');

export const api = axios.create({
  baseURL: normalizedApiBaseUrl,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});
