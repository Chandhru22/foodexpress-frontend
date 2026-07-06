import axiosClient from '@api/axiosClient';
import { CATEGORY_ENDPOINTS } from '@constants/apiEndpoints';

const categoryService = {
  list: () => axiosClient.get(CATEGORY_ENDPOINTS.LIST).then((r) => r.data),
  detail: (id) => axiosClient.get(CATEGORY_ENDPOINTS.DETAIL(id)).then((r) => r.data),
};

export default categoryService;
