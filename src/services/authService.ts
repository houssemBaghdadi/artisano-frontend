import axios from 'axios';
import { LoginRequest, RegisterRequest, AuthResponse } from '../types/Auth';

const API_URL = 'http://localhost:8080/api/auth';

export const login = async (data: LoginRequest): Promise<AuthResponse> => {
    const response = await axios.post(`${API_URL}/login`, data);
    if (response.data.token) {
        localStorage.setItem('token', response.data.token);
    }
    return response.data;
};

export const register = async (data: RegisterRequest): Promise<AuthResponse> => {
    const response = await axios.post(`${API_URL}/register`, data);
    return response.data;
};

export const logout = () => {
    localStorage.removeItem('token');
};