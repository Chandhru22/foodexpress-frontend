import axiosClient from '@api/axiosClient';
import { PRODUCT_ENDPOINTS } from '@constants/apiEndpoints';

const productService = {
  list: (params) => axiosClient.get(PRODUCT_ENDPOINTS.LIST, { params }).then((r) => r.data),
  detail: (id) => axiosClient.get(PRODUCT_ENDPOINTS.DETAIL(id)).then((r) => r.data),
  featured: () => axiosClient.get(PRODUCT_ENDPOINTS.FEATURED).then((r) => r.data),
  trending: () => axiosClient.get(PRODUCT_ENDPOINTS.TRENDING).then((r) => r.data),
  search: (query) => axiosClient.get(PRODUCT_ENDPOINTS.SEARCH, { params: { q: query } }).then((r) => r.data),
};

export default productService;
