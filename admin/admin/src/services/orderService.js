import api from './api';

export async function getAllOrders({ page = 1, limit = 10, status = '' } = {}) {
  const params = { page, limit };
  if (status) params.status = status;
  const response = await api.get('/orders/all', { params });
  return response.data;
}
