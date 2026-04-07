import api from './api';
export const analyticsService = {
  getDashboard: () => api.get('/analytics/dashboard'),
  getGoalScore: (goalId) => api.get(`/analytics/goal/${goalId}/score`),
};
