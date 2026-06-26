import api from './api';

export const dashboardService = {
  async getStats(fakultas?: string) {
    const params = fakultas ? { fakultas } : {};
    const response = await api.get('/api/dashboard/stats', { params });
    return response.data;
  },

  async getCharts() {
    const response = await api.get('/api/dashboard/charts');
    return response.data;
  },

  async getReviews(params: any) {
    const response = await api.get('/api/dashboard/reviews', { params });
    return response.data;
  },

  async getFaculties() {
    const response = await api.get('/api/dashboard/faculties');
    return response.data;
  },

  async testModel(text: string) {
    const response = await api.post('/api/sandbox/predict', { text });
    return response.data;
  }
};
