/**
 * Centralized API endpoint definitions.
 * Every service module imports from here — never hardcode a URL string
 * anywhere else in the app. Keeps backend contract changes to one file.
 */

export const AUTH_ENDPOINTS = {
  LOGIN: '/token/',
  REFRESH: '/token/refresh/',
  REGISTER: '/auth/register/',
  LOGOUT: '/auth/logout/',
  FORGOT_PASSWORD: '/auth/password-reset/',
  RESET_PASSWORD: '/auth/password-reset-confirm/',
  ME: '/auth/me/',
};

export const PRODUCT_ENDPOINTS = {
  LIST: '/products/',
  DETAIL: (id) => `/products/${id}/`,
  FEATURED: '/products/featured/',
  TRENDING: '/products/trending/',
  SEARCH: '/products/search/',
};

export const CATEGORY_ENDPOINTS = {
  LIST: '/categories/',
  DETAIL: (id) => `/categories/${id}/`,
};

export const CART_ENDPOINTS = {
  GET: '/cart/',
  ADD_ITEM: '/cart/items/',
  UPDATE_ITEM: (id) => `/cart/items/${id}/`,
  REMOVE_ITEM: (id) => `/cart/items/${id}/`,
  CLEAR: '/cart/clear/',
};

export const WISHLIST_ENDPOINTS = {
  LIST: '/wishlist/',
  ADD: '/wishlist/',
  REMOVE: (id) => `/wishlist/${id}/`,
};

export const ADDRESS_ENDPOINTS = {
  LIST: '/addresses/',
  DETAIL: (id) => `/addresses/${id}/`,
  SET_DEFAULT: (id) => `/addresses/${id}/set-default/`,
};

export const CHECKOUT_ENDPOINTS = {
  CREATE: '/checkout/',
};

export const PAYMENT_ENDPOINTS = {
  CREATE_INTENT: '/payments/create/',
  VERIFY: '/payments/verify/',
};

export const ORDER_ENDPOINTS = {
  LIST: '/orders/',
  DETAIL: (id) => `/orders/${id}/`,
  TRACK: (id) => `/orders/${id}/track/`,
  CANCEL: (id) => `/orders/${id}/cancel/`,
};

export const PROFILE_ENDPOINTS = {
  GET: '/profile/',
  UPDATE: '/profile/',
  CHANGE_PASSWORD: '/profile/change-password/',
};

export const NOTIFICATION_ENDPOINTS = {
  LIST: '/notifications/',
  MARK_READ: (id) => `/notifications/${id}/read/`,
  MARK_ALL_READ: '/notifications/mark-all-read/',
};

export const ADMIN_ENDPOINTS = {
  DASHBOARD_STATS: '/admin/dashboard/stats/',
  ORDERS: '/admin/orders/',
  ORDER_DETAIL: (id) => `/admin/orders/${id}/`,
  CUSTOMERS: '/admin/customers/',
  CUSTOMER_DETAIL: (id) => `/admin/customers/${id}/`,
  PRODUCTS: '/admin/products/',
  PRODUCT_DETAIL: (id) => `/admin/products/${id}/`,
  CATEGORIES: '/admin/categories/',
  PAYMENTS: '/admin/payments/',
  ANALYTICS: '/admin/analytics/',
  REVENUE: '/admin/analytics/revenue/',
  REPORTS: '/admin/reports/',
};
