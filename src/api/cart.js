import apiClient from './client';

export const cartApi = {
  get: () => apiClient.get('/cart'),
  add: (data) => apiClient.post('/cart', data),
  updateItem: (itemId, data) => apiClient.put(`/cart/${itemId}`, data),
  removeItem: (itemId) => apiClient.delete(`/cart/${itemId}`),
  clear: () => apiClient.delete('/cart'),
};
