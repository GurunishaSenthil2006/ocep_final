import api from './api';
export const taskService = {
  create: (data) => api.post('/tasks', data),
  getByPlan: (planId) => api.get(`/tasks/plan/${planId}`),
  updateStatus: (id, is_completed) => api.put(`/tasks/${id}/status`, { is_completed }),
  delete: (id) => api.delete(`/tasks/${id}`),
};
