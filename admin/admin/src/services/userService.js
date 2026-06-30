import api from './api';

export async function getUsers({ page = 1, limit = 10, search = '' } = {}) {
  const params = { page, limit };
  if (search) params.search = search;
  const response = await api.get('/auth/users', { params });
  return response.data;
}
