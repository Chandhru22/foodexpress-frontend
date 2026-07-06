import axiosClient from '@api/axiosClient';
import { ADMIN_ENDPOINTS } from '@constants/apiEndpoints';

const adminService = {
  dashboardStats: () => axiosClient.get(ADMIN_ENDPOINTS.DASHBOARD_STATS).then((r) => r.data),
  orders: (params) => axiosClient.get(ADMIN_ENDPOINTS.ORDERS, { params }).then((r) => r.data),
  orderDetail: (id) => axiosClient.get(ADMIN_ENDPOINTS.ORDER_DETAIL(id)).then((r) => r.data),
  customers: (params) => axiosClient.get(ADMIN_ENDPOINTS.CUSTOMERS, { params }).then((r) => r.data),
  customerDetail: (id) => axiosClient.get(ADMIN_ENDPOINTS.CUSTOMER_DETAIL(id)).then((r) => r.data),
  products: (params) => axiosClient.get(ADMIN_ENDPOINTS.PRODUCTS, { params }).then((r) => r.data),
  createProduct: (payload) => axiosClient.post(ADMIN_ENDPOINTS.PRODUCTS, payload).then((r) => r.data),
  updateProduct: (id, payload) => axiosClient.patch(ADMIN_ENDPOINTS.PRODUCT_DETAIL(id), payload).then((r) => r.data),
  deleteProduct: (id) => axiosClient.delete(ADMIN_ENDPOINTS.PRODUCT_DETAIL(id)).then((r) => r.data),
  categories: () => axiosClient.get(ADMIN_ENDPOINTS.CATEGORIES).then((r) => r.data),
  payments: (params) => axiosClient.get(ADMIN_ENDPOINTS.PAYMENTS, { params }).then((r) => r.data),
  analytics: () => axiosClient.get(ADMIN_ENDPOINTS.ANALYTICS).then((r) => r.data),
  revenue: (params) => axiosClient.get(ADMIN_ENDPOINTS.REVENUE, { params }).then((r) => r.data),
  reports: () => axiosClient.get(ADMIN_ENDPOINTS.REPORTS).then((r) => r.data),
};

export default adminService;
