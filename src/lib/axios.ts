import axios from 'axios';
import { refreshToken } from './auth';
import { apiURL } from './variables';

const api = axios.create({
  baseURL: `${apiURL}/api/`,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    console.log(error);
    // Éviter la boucle sur les requêtes de rafraîchissement
    if (error.response?.status === 401 && 
        !originalRequest.url.includes('auth/token/refresh') &&
        !originalRequest._retry) {
      
      originalRequest._retry = true;
      
      try {
        const newToken = await refreshToken();
        localStorage.setItem('access', newToken);
        api.defaults.headers.common['Authorization'] = `Bearer ${newToken}`;
        
        return api(originalRequest);
      } catch (refreshError) {
        localStorage.removeItem('user');
        localStorage.removeItem('access');
        localStorage.removeItem('refresh');
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }
    
    return Promise.reject(error);
  }
);

export default api;