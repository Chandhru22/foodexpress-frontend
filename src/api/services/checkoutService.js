import axiosClient from '@api/axiosClient';
import { CHECKOUT_ENDPOINTS } from '@constants/apiEndpoints';

const checkoutService = {
  create: (payload) => axiosClient.post(CHECKOUT_ENDPOINTS.CREATE, payload).then((r) => r.data),
};

export default checkoutService;
