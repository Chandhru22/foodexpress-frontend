import axios from 'axios';
import { AUTH_ENDPOINTS } from '@constants/apiEndpoints';
import { getAccessToken, getRefreshToken, setTokens, clearTokens } from '@utils/tokenStorage';

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';

/**
 * Primary Axios instance used by every service module.
 * Handles:
 *  - Attaching the JWT access token to every request
 *  - Silently refreshing an expired access token and retrying the
 *    original request exactly once
 *  - Queuing concurrent requests while a refresh is in flight, so we
 *    don't fire N refresh calls for N simultaneous 401s
 *  - Normalizing network/server errors into a predictable shape
 */
const axiosClient = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ---- Request interceptor: attach access token -----------------------------
axiosClient.interceptors.request.use(
  (config) => {
    const token = getAccessToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ---- Refresh queue so concurrent 401s share one refresh call --------------
let isRefreshing = false;
let refreshSubscribers = [];

function subscribeTokenRefresh(callback) {
  refreshSubscribers.push(callback);
}

function onRefreshed(newToken) {
  refreshSubscribers.forEach((callback) => callback(newToken));
  refreshSubscribers = [];
}

// ---- Response interceptor: normalize errors + auto refresh ----------------
axiosClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Network failure (server unreachable, CORS, offline, timeout)
    if (!error.response) {
      return Promise.reject({
        isNetworkError: true,
        message: 'Unable to reach the server. Check your connection and try again.',
      });
    }

    const { status } = error.response;
    const isAuthEndpoint =
      originalRequest.url?.includes(AUTH_ENDPOINTS.LOGIN) ||
      originalRequest.url?.includes(AUTH_ENDPOINTS.REFRESH);

    // 401 → attempt exactly one silent refresh, then retry
    if (status === 401 && !originalRequest._retry && !isAuthEndpoint) {
      const refreshToken = getRefreshToken();

      if (!refreshToken) {
        clearTokens();
        return Promise.reject({ isUnauthorized: true, message: 'Session expired. Please log in again.' });
      }

      originalRequest._retry = true;

      if (isRefreshing) {
        // Wait for the in-flight refresh to finish, then retry with new token
        return new Promise((resolve) => {
          subscribeTokenRefresh((newToken) => {
            originalRequest.headers.Authorization = `Bearer ${newToken}`;
            resolve(axiosClient(originalRequest));
          });
        });
      }

      isRefreshing = true;

      try {
        const { data } = await axios.post(`${BASE_URL}${AUTH_ENDPOINTS.REFRESH}`, {
          refresh: refreshToken,
        });
        const newAccessToken = data.access;
        setTokens({ access: newAccessToken, refresh: refreshToken });
        isRefreshing = false;
        onRefreshed(newAccessToken);

        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return axiosClient(originalRequest);
      } catch (refreshError) {
        isRefreshing = false;
        refreshSubscribers = [];
        clearTokens();
        return Promise.reject({ isUnauthorized: true, message: 'Session expired. Please log in again.' });
      }
    }

    if (status === 401 || status === 403) {
      return Promise.reject({ isUnauthorized: true, message: 'You are not authorized to perform this action.' });
    }

    if (status === 404) {
      return Promise.reject({ isNotFound: true, message: 'The requested resource was not found.' });
    }

    if (status >= 500) {
      return Promise.reject({ isServerError: true, message: 'Something went wrong on our end. Please try again shortly.' });
    }

    // Validation / client errors — surface backend message(s) as-is
    return Promise.reject({
      isValidationError: status === 400 || status === 422,
      message: extractErrorMessage(error.response.data),
      fieldErrors: typeof error.response.data === 'object' ? error.response.data : null,
      status,
    });
  }
);

function extractErrorMessage(data) {
  if (!data) return 'Something went wrong. Please try again.';
  if (typeof data === 'string') return data;
  if (data.detail) return data.detail;
  if (data.message) return data.message;
  const firstKey = Object.keys(data)[0];
  if (firstKey && Array.isArray(data[firstKey])) return data[firstKey][0];
  if (firstKey && typeof data[firstKey] === 'string') return data[firstKey];
  return 'Something went wrong. Please try again.';
}

export default axiosClient;
