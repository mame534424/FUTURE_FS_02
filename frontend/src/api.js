import axios from 'axios';

// Centralized API client with base URL
const api = axios.create({
  baseURL: 'http://localhost:3000',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Error interceptor to normalize error responses
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Normalize error structure for easier handling
    const normalizedError = {
      message: error.response?.data?.message || error.message || 'An error occurred',
      status: error.response?.status || 500,
      data: error.response?.data || null,
    };
    
    // Log error for debugging (remove in production or use proper logging)
    console.error('API Error:', normalizedError);
    
    return Promise.reject(normalizedError);
  }
);

export default api;

