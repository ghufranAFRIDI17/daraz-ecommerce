import api from './api';

export async function login({ email, password }) {
  const response = await api.post('/auth/admin/login', { email, password });
  const data = response.data;

  if (!data?.token || !data?.user) {
    throw new Error('Login failed: missing token/user in response');
  }

  localStorage.setItem('token', data.token);
  localStorage.setItem('user', JSON.stringify(data.user));

  return data;
}

export async function getMe() {
  const response = await api.get('/auth/me');
  return response.data;
}

export function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
}
