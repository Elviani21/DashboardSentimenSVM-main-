import api from './api';

export const authService = {
  async login(credentials: any) {
    const response = await api.post('/api/auth/login', credentials);
    if (response.data.access_token) {
      localStorage.setItem('token', response.data.access_token);
    }
    return response.data;
  },
  
  async logout() {
    localStorage.removeItem('token');
  },
  
  async getMe() {
    const response = await api.get('/api/auth/me');
    return response.data;
  }
};
