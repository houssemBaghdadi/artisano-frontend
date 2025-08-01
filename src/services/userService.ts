import axios from 'axios';
import { AuthResponse } from '../types/Auth';

const API_URL = 'http://localhost:8080/api/users';

const axiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
});

// Add token to requests
axiosInstance.interceptors.request.use(
  config => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  error => Promise.reject(error)
);

export const getCurrentUser = async (): Promise<AuthResponse['user']> => {
  const userId = localStorage.getItem('userId');
  if (!userId) {
    throw new Error('User ID not found');
  }
  const response = await axiosInstance.get(`/${userId}`);
  return response.data;
};

export const updateUserProfile = async (userId: string, userData: Partial<AuthResponse['user']>): Promise<AuthResponse['user']> => {
  const response = await axiosInstance.put(`/${userId}`, userData);
  return response.data;
};