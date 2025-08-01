import axios from 'axios';
import { LoginRequest, RegisterRequest, AuthResponse } from '../types/Auth';

const API_URL = 'http://localhost:8080/api/auth';

// Create a custom event for auth state changes
export const authStateChanged = new Event('authStateChanged');

export const login = async (data: LoginRequest): Promise<AuthResponse> => {
    const response = await axios.post(`${API_URL}/login`, data);
    if (response.data.token) {
        localStorage.setItem('token', response.data.token);
        // Stockez également le nom d'utilisateur ici pour être sûr
        localStorage.setItem('username', response.data.user.username || response.data.user.email);
        // Dispatch event to notify app of auth state change
        window.dispatchEvent(authStateChanged);
    }
    return response.data;
};

export const register = async (data: RegisterRequest): Promise<AuthResponse> => {
    const response = await axios.post(`${API_URL}/register`, data);
    return response.data;
};

export const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userType');
    localStorage.removeItem('username');
    localStorage.removeItem('userId');
    // Dispatch event to notify app of auth state change
    window.dispatchEvent(authStateChanged);
};