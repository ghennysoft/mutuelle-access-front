import axios from 'axios';
import api from './axios';
// import { jwtDecode } from 'jwt-decode';
import { apiURL } from './variables';

export const login = async (credentials) => {
  try {
    const response = await axios.post(`${apiURL}/api/auth/token/`, credentials);
    localStorage.setItem('access', response.data.access);
    localStorage.setItem('refresh', response.data.refresh);
    // return jwtDecode(response.data.access);
  } catch (error) {
    console.log(error);
  }
};

export const register = async (userData) => {
  // await api.post(`${apiURL}/api/auth/register/`, userData);
  try {
    const response = await axios.post(`${apiURL}/api/auth/register/`, userData)
    return response.data;
  } catch (error) {
    // console.log(err);
  }
};

export const getProfile = async () => {
  const response = await api.get('profile/');
  return response.data;
};

export const updateProfile = async (profileData) => {
  // const formData = new FormData();
  // for (const key in profileData) {
  //   if (profileData[key] !== null && profileData[key] !== undefined) {
  //     formData.append(key, profileData[key]);
  //   }
  // }
  
  try {
    const response = await api.patch('accounts/profile-edit/', profileData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    console.log(response.data);
    
    // Mettre à jour le token avec les nouvelles données
    localStorage.setItem('access', response.data.access);
    localStorage.setItem('refresh', response.data.refresh);
    
    // return jwtDecode(response.data.access);
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const refreshToken = async () => {
  try {
    const refresh = localStorage.getItem('refresh');
    if (!refresh) {
      throw new Error('No refresh token');
    }
    
    const response = await api.post('auth/token/refresh/', { refresh });
    const newAccessToken = response.data.access;
    
    // Stocker le nouveau token sans JSON.stringify
    localStorage.setItem('access', newAccessToken);
    return newAccessToken;
  } catch (error) {
    localStorage.removeItem('access');
    localStorage.removeItem('refresh');
    throw error;
  }
};