import axiosClient from '@api/axiosClient';
import { PAYMENT_ENDPOINTS } from '@constants/apiEndpoints';

const paymentService = {
  createIntent: (payload) => axiosClient.post(PAYMENT_ENDPOINTS.CREATE_INTENT, payload).then((r) => r.data),
  verify: (payload) => axiosClient.post(PAYMENT_ENDPOINTS.VERIFY, payload).then((r) => r.data),
};

export default paymentService;
