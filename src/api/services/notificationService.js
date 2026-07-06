import axiosClient from '@api/axiosClient';
import { NOTIFICATION_ENDPOINTS } from '@constants/apiEndpoints';

const notificationService = {
  list: () => axiosClient.get(NOTIFICATION_ENDPOINTS.LIST).then((r) => r.data),
  markRead: (id) => axiosClient.post(NOTIFICATION_ENDPOINTS.MARK_READ(id)).then((r) => r.data),
  markAllRead: () => axiosClient.post(NOTIFICATION_ENDPOINTS.MARK_ALL_READ).then((r) => r.data),
};

export default notificationService;
