import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add auth token to requests
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Handle response errors
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

// Auth API
export const authAPI = {
    register: (data) => api.post('/auth/register', data),
    login: (data) => api.post('/auth/login', data),
    getMe: () => api.get('/auth/me'),
};

// Services API
export const servicesAPI = {
    getAll: (params) => api.get('/services', { params }),
    getById: (id) => api.get(`/services/${id}`),
    create: (data) => api.post('/services', data),
    update: (id, data) => api.put(`/services/${id}`, data),
    delete: (id) => api.delete(`/services/${id}`),
};

// Bookings API
export const bookingsAPI = {
    getAll: (params) => api.get('/bookings', { params }),
    getMyBookings: () => api.get('/bookings'),
    getById: (id) => api.get(`/bookings/${id}`),
    create: (data) => api.post('/bookings', data),
    updateStatus: (id, status) => api.put(`/bookings/${id}/status`, { status }),
    addReview: (id, data) => api.post(`/bookings/${id}/review`, data),
    sendMessage: (id, message) => api.post(`/bookings/${id}/message`, { message }),
};

// Users API
export const usersAPI = {
    getById: (id) => api.get(`/users/${id}`),
    updateProfile: (data) => api.put('/users/profile', data),
};

// Admin API
export const adminAPI = {
    getStats: () => api.get('/admin/stats'),
    getUsers: () => api.get('/admin/users'),
    getServices: () => api.get('/admin/services'),
    getBookings: () => api.get('/admin/bookings'),
    toggleUserActive: (id) => api.put(`/admin/users/${id}/toggle-active`),
    deleteService: (id) => api.delete(`/admin/services/${id}`),
    toggleFeatured: (id) => api.put(`/admin/services/${id}/toggle-featured`),
};

export default api;
