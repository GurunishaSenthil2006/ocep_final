import api from './api';
export const notificationService = {
  getAll: () => api.get('/notifications'),
  markRead: () => api.put('/notifications/read-all'),
};
