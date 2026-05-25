/**
 * Axios API Service Configuration
 * 
 * This file configures the Axios HTTP client for making API requests.
 * It includes:
 * - Base URL configuration
 * - Default headers
 * - Request/response interceptors
 * - Error handling
 */

import axios from 'axios';

/**
 * Create an Axios instance with default configuration
 */
const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:8000',
  timeout: 10000, // 10 seconds
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Request Interceptor
 * 
 * Runs before every request.
 * Used for:
 * - Adding authentication tokens
 * - Adding request IDs for tracking
 * - Logging
 */
API.interceptors.request.use(
  (config) => {
    // Add JWT token if available
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

/**
 * Response Interceptor
 * 
 * Runs after every response.
 * Used for:
 * - Handling 401 Unauthorized (refresh token or logout)
 * - Handling errors globally
 * - Logging
 */
API.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Handle 401 Unauthorized
    if (error.response?.status === 401) {
      // Clear token and redirect to login
      localStorage.removeItem('access_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default API;
