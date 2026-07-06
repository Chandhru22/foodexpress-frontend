import axiosClient from '@api/axiosClient';
import { ORDER_ENDPOINTS } from '@constants/apiEndpoints';

const orderService = {
  list: (params) => axiosClient.get(ORDER_ENDPOINTS.LIST, { params }).then((r) => r.data),
  detail: (id) => axiosClient.get(ORDER_ENDPOINTS.DETAIL(id)).then((r) => r.data),
  track: (id) => axiosClient.get(ORDER_ENDPOINTS.TRACK(id)).then((r) => r.data),
  cancel: (id) => axiosClient.post(ORDER_ENDPOINTS.CANCEL(id)).then((r) => r.data),
};

export default orderService;
