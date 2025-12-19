import api from './api';

export const registerUser = (data: {
  name: string;
  email: string;
  password: string;
  role?: 'admin' | 'user';
}) => api.post('/users/register', data);

export const loginUser = (data: {
  email: string;
  password: string;
}) => api.post('/users/login', data);
