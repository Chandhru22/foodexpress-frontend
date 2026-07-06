import axiosClient from '@api/axiosClient';
import { ADDRESS_ENDPOINTS } from '@constants/apiEndpoints';

const addressService = {
  list: () => axiosClient.get(ADDRESS_ENDPOINTS.LIST).then((r) => r.data),
  create: (payload) => axiosClient.post(ADDRESS_ENDPOINTS.LIST, payload).then((r) => r.data),
  update: (id, payload) => axiosClient.patch(ADDRESS_ENDPOINTS.DETAIL(id), payload).then((r) => r.data),
  remove: (id) => axiosClient.delete(ADDRESS_ENDPOINTS.DETAIL(id)).then((r) => r.data),
  setDefault: (id) => axiosClient.post(ADDRESS_ENDPOINTS.SET_DEFAULT(id)).then((r) => r.data),
};

export default addressService;
