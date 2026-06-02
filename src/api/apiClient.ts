/**
 * API Client — Axios
 *
 * Centralized Axios instance with JWT interceptor and
 * base URL for the PHP backend REST API.
 * During development, all calls go through the mockApi service instead.
 */

import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_BASE_URL = 'https://api.erp.college.edu/v1/student';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// Request interceptor — inject JWT token
apiClient.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem('@student_erp_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor — global error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired — could trigger logout here
      console.warn('[API] Unauthorized — session may have expired.');
    }
    return Promise.reject(error);
  }
);

export default apiClient;
