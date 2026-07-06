/**
 * Single source of truth for reading/writing JWT tokens.
 * Kept separate from redux-persist so axiosClient (which sits outside
 * the React tree) can read tokens synchronously without importing the store.
 */

const ACCESS_KEY = 'fe_access_token';
const REFRESH_KEY = 'fe_refresh_token';

export function getAccessToken() {
  return localStorage.getItem(ACCESS_KEY);
}

export function getRefreshToken() {
  return localStorage.getItem(REFRESH_KEY);
}

export function setTokens({ access, refresh }) {
  if (access) localStorage.setItem(ACCESS_KEY, access);
  if (refresh) localStorage.setItem(REFRESH_KEY, refresh);
}

export function clearTokens() {
  localStorage.removeItem(ACCESS_KEY);
  localStorage.removeItem(REFRESH_KEY);
}
