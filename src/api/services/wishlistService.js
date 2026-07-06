import axiosClient from '@api/axiosClient';
import { WISHLIST_ENDPOINTS } from '@constants/apiEndpoints';

const wishlistService = {
  list: () => axiosClient.get(WISHLIST_ENDPOINTS.LIST).then((r) => r.data),
  add: (productId) => axiosClient.post(WISHLIST_ENDPOINTS.ADD, { product: productId }).then((r) => r.data),
  remove: (id) => axiosClient.delete(WISHLIST_ENDPOINTS.REMOVE(id)).then((r) => r.data),
};

export default wishlistService;
