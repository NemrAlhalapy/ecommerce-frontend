import apiClient from './client';

export const categoriesApi = {
  list: () => apiClient.get('/categories'),
  get: (id) => apiClient.get(`/categories/${id}`),
  create: (data) => apiClient.post('/categories', data),
  update: (id, data) => apiClient.put(`/categories/${id}`, data),
  remove: (id) => apiClient.delete(`/categories/${id}`),
  trashed: () => apiClient.get('/categories/trashed/list'),
  restore: (id) => apiClient.patch(`/categories/${id}/restore`),
  forceDelete: (id) => apiClient.delete(`/categories/${id}/force`),
};

export const productsApi = {
  list: (categoryId) =>
    apiClient.get('/products', { params: categoryId ? { category_id: categoryId } : {} }),
  get: (id) => apiClient.get(`/products/${id}`),
  create: (data) => apiClient.post('/products', data),
  update: (id, data) => apiClient.put(`/products/${id}`, data),
  remove: (id) => apiClient.delete(`/products/${id}`),
  trashed: () => apiClient.get('/products/trashed/list'),
  restore: (id) => apiClient.patch(`/products/${id}/restore`),
  forceDelete: (id) => apiClient.delete(`/products/${id}/force`),
};

export const colorsApi = {
  list: () => apiClient.get('/colors'),
  get: (id) => apiClient.get(`/colors/${id}`),
  create: (data) => apiClient.post('/colors', data),
  update: (id, data) => apiClient.put(`/colors/${id}`, data),
  remove: (id) => apiClient.delete(`/colors/${id}`),
  trashed: () => apiClient.get('/colors/trashed/list'),
  restore: (id) => apiClient.patch(`/colors/${id}/restore`),
  forceDelete: (id) => apiClient.delete(`/colors/${id}/force`),
};

export const sizesApi = {
  list: () => apiClient.get('/sizes'),
  get: (id) => apiClient.get(`/sizes/${id}`),
  create: (data) => apiClient.post('/sizes', data),
  update: (id, data) => apiClient.put(`/sizes/${id}`, data),
  remove: (id) => apiClient.delete(`/sizes/${id}`),
  trashed: () => apiClient.get('/sizes/trashed/list'),
  restore: (id) => apiClient.patch(`/sizes/${id}/restore`),
  forceDelete: (id) => apiClient.delete(`/sizes/${id}/force`),
};

export const variantsApi = {
  list: (productId) =>
    apiClient.get('/product-variants', { params: productId ? { product_id: productId } : {} }),
  get: (id) => apiClient.get(`/product-variants/${id}`),
  create: (data) => apiClient.post('/product-variants', data),
  update: (id, data) => apiClient.put(`/product-variants/${id}`, data),
  remove: (id) => apiClient.delete(`/product-variants/${id}`),
  trashed: () => apiClient.get('/product-variants/trashed/list'),
  restore: (id) => apiClient.patch(`/product-variants/${id}/restore`),
  forceDelete: (id) => apiClient.delete(`/product-variants/${id}/force`),
  attachSize: (variantId, data) => apiClient.post(`/product-variants/${variantId}/sizes`, data),
  detachSize: (variantId, sizeId) =>
    apiClient.delete(`/product-variants/${variantId}/sizes/${sizeId}`),
};
