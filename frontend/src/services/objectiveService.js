import api from './api';
export const objectiveService = {
  getAll: (course_code) => api.get('/objectives', { params: course_code ? { course_code } : {} }),
  create: (data) => api.post('/objectives', data),
  addAssessment: (id, data) => api.post(`/objectives/${id}/assessments`, data),
  getAssessments: () => api.get('/objectives/assessments'),
  delete: (id) => api.delete(`/objectives/${id}`),
};
