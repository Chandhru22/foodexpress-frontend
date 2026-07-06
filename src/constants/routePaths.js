/**
 * Every route in the app, in one place.
 * Components must navigate/Link using these constants — never a raw string —
 * so a path change only ever happens here.
 */

export const ROUTES = {
  // Public / customer
  HOME: '/',
  PRODUCT_LIST: '/products',
  PRODUCT_DETAIL: (id = ':id') => `/products/${id}`,
  SEARCH: '/search',
  CATEGORY: (slug = ':slug') => `/category/${slug}`,
  WISHLIST: '/wishlist',
  CART: '/cart',
  CHECKOUT: '/checkout',
  CHECKOUT_ADDRESS: '/checkout/address',
  CHECKOUT_PAYMENT: '/checkout/payment',
  PAYMENT_SUCCESS: '/payment/success',
  PAYMENT_FAILED: '/payment/failed',
  ORDER_SUCCESS: (id = ':id') => `/order-success/${id}`,
  ORDERS: '/orders',
  ORDER_DETAIL: (id = ':id') => `/orders/${id}`,
  ORDER_TRACKING: (id = ':id') => `/orders/${id}/track`,
  PROFILE: '/profile',
  SETTINGS: '/settings',
  NOTIFICATIONS: '/notifications',
  CONTACT: '/contact',
  ABOUT: '/about',

  // Auth
  LOGIN: '/login',
  REGISTER: '/register',
  FORGOT_PASSWORD: '/forgot-password',
  RESET_PASSWORD: '/reset-password',

  // Admin
  ADMIN_DASHBOARD: '/admin',
  ADMIN_ORDERS: '/admin/orders',
  ADMIN_ORDER_DETAIL: (id = ':id') => `/admin/orders/${id}`,
  ADMIN_CUSTOMERS: '/admin/customers',
  ADMIN_CUSTOMER_DETAIL: (id = ':id') => `/admin/customers/${id}`,
  ADMIN_PRODUCTS: '/admin/products',
  ADMIN_CATEGORIES: '/admin/categories',
  ADMIN_PAYMENTS: '/admin/payments',
  ADMIN_ANALYTICS: '/admin/analytics',
  ADMIN_REVENUE: '/admin/revenue',
  ADMIN_REPORTS: '/admin/reports',
  ADMIN_SETTINGS: '/admin/settings',
  ADMIN_PROFILE: '/admin/profile',

  // Errors
  NOT_FOUND: '/404',
  SERVER_ERROR: '/500',
  UNAUTHORIZED: '/401',
};
