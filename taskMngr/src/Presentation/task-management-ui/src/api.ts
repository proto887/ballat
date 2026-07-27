import axios from 'axios';

const api = axios.create({
  baseURL: 'https://localhost:7121/api', // Asegúrate de ajustar el puerto de la API si varía
});

// Interceptor para inyectar token JWT automáticamente
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;