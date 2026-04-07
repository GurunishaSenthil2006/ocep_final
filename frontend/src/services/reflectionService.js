import api from './api';
export const reflectionService = {
  submit: (data) => api.post('/reflections', data),
  getAll: (goal_id) => api.get('/reflections', { params: goal_id ? { goal_id } : {} }),
};
