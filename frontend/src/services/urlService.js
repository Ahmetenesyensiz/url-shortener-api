import api from './api';

export const urlService = {
  createShortUrl: async (urlData) => {
    const response = await api.post('/api/urls', urlData);
    return response.data;
  },

  getUserUrls: async () => {
    const response = await api.get('/api/urls');
    return response.data;
  },

  getUrlDetails: async (id) => {
    const response = await api.get(`/api/urls/${id}`);
    return response.data;
  },

  deleteUrl: async (id) => {
    await api.delete(`/api/urls/${id}`);
  },
};
