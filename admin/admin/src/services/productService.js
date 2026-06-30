import api from './api';

export async function getProducts({ page = 1, limit = 100, search = '', category = '' } = {}) {
  const params = {
    page,
    limit,
  };
  if (search) params.search = search;
  if (category) params.category = category;

  const response = await api.get('/products', { params });
  return response.data;
}

export async function getProduct(id) {
  const response = await api.get(`/products/${id}`);
  return response.data;
}

export async function createProduct(payload) {
  const response = await api.post('/products', payload);
  return response.data;
}

export async function updateProduct(id, payload) {
  const response = await api.put(`/products/${id}`, payload);
  return response.data;
}

export async function deleteProduct(id) {
  const response = await api.delete(`/products/${id}`);
  return response.data;
}

export async function getCategories() {
  const response = await api.get('/products/categories');
  return response.data;
}
