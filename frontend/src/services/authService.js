import api from './api';

export const login = async (email, password) => {
  const response = await api.post('/auth/login', { email, password });

  localStorage.setItem('notes_app_token', response.data.token);
  localStorage.setItem('notes_app_user', JSON.stringify({
    id: response.data.id,
    username: response.data.username,
    email: response.data.email,
  }));

  return response.data;
};

export const register = async (username, email, password) => {
  const response = await api.post('/auth/register', { username, email, password });

  localStorage.setItem('notes_app_token', response.data.token);
  localStorage.setItem('notes_app_user', JSON.stringify({
    id: response.data.id,
    username: response.data.username,
    email: response.data.email,
  }));

  return response.data;
};

export const logout = () => {
  localStorage.removeItem('notes_app_token');
  localStorage.removeItem('notes_app_user');
};

export const getToken = () => localStorage.getItem('notes_app_token');

export const getCurrentUser = () => {
  const stored = localStorage.getItem('notes_app_user');
  return stored ? JSON.parse(stored) : null;
};
