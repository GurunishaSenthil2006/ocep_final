import api from './api';
export const studyPlanService = {
  getAll: () => api.get('/study-plans'),
  getByGoal: (goalId) => api.get(`/study-plans/goal/${goalId}`),
  create: (data) => api.post('/study-plans', data),
  update: (id, data) => api.put(`/study-plans/${id}`, data),
  delete: (id) => api.delete(`/study-plans/${id}`),
};
