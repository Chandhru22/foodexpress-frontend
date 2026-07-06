import axiosClient from '@api/axiosClient';
import { PROFILE_ENDPOINTS } from '@constants/apiEndpoints';

const profileService = {
  get: () => axiosClient.get(PROFILE_ENDPOINTS.GET).then((r) => r.data),
  update: (payload) => axiosClient.patch(PROFILE_ENDPOINTS.UPDATE, payload).then((r) => r.data),
  changePassword: (payload) => axiosClient.post(PROFILE_ENDPOINTS.CHANGE_PASSWORD, payload).then((r) => r.data),
};

export default profileService;
