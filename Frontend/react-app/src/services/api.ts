// src/services/api.ts
import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8080/api",
});

// Attach JWT token automatically
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");

    if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});
// Utility methods
export const setAuthToken = (token: string): void =>{
    localStorage.setItem('token', token);
};
export const getAuthToken = (): string | null =>{
    return localStorage.getItem('token');
};
export const removeAuthToken = (): void =>{
    localStorage.removeItem('token');
};


export default api;
