import api from './api';
export const userService = {
  getAll: () => api.get('/users'),
  updateRole: (id, role) => api.put(`/users/${id}/role`, { role }),
  toggle: (id) => api.put(`/users/${id}/toggle`),
  delete: (id) => api.delete(`/users/${id}`),
};
