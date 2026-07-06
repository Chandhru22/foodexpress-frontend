import axiosClient from '@api/axiosClient';
import { CART_ENDPOINTS } from '@constants/apiEndpoints';

const cartService = {
  get: () => axiosClient.get(CART_ENDPOINTS.GET).then((r) => r.data),
  addItem: (payload) => axiosClient.post(CART_ENDPOINTS.ADD_ITEM, payload).then((r) => r.data),
  updateItem: (id, payload) => axiosClient.patch(CART_ENDPOINTS.UPDATE_ITEM(id), payload).then((r) => r.data),
  removeItem: (id) => axiosClient.delete(CART_ENDPOINTS.REMOVE_ITEM(id)).then((r) => r.data),
  clear: () => axiosClient.post(CART_ENDPOINTS.CLEAR).then((r) => r.data),
};

export default cartService;
