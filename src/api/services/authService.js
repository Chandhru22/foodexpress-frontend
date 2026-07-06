import axiosClient from '@api/axiosClient';
import { AUTH_ENDPOINTS } from '@constants/apiEndpoints';

/**
 * All authentication-related API calls.
 * Every feature slice should call through here rather than hitting
 * axiosClient directly, so the request shape only lives in one place.
 */
const authService = {
  login: (credentials) => axiosClient.post(AUTH_ENDPOINTS.LOGIN, credentials).then((res) => res.data),

  register: (payload) => axiosClient.post(AUTH_ENDPOINTS.REGISTER, payload).then((res) => res.data),

  logout: (refreshToken) =>
    axiosClient.post(AUTH_ENDPOINTS.LOGOUT, { refresh: refreshToken }).then((res) => res.data),

  forgotPassword: (email) =>
    axiosClient.post(AUTH_ENDPOINTS.FORGOT_PASSWORD, { email }).then((res) => res.data),

  resetPassword: (payload) =>
    axiosClient.post(AUTH_ENDPOINTS.RESET_PASSWORD, payload).then((res) => res.data),

  getCurrentUser: () => axiosClient.get(AUTH_ENDPOINTS.ME).then((res) => res.data),

  refreshToken: (refresh) =>
    axiosClient.post(AUTH_ENDPOINTS.REFRESH, { refresh }).then((res) => res.data),
};

export default authService;
