import api from './api';

export const getFlights = (params?: any) =>
  api.get('/flights', { params });

export const createFlight = (data: any) =>
  api.post('/flights', data);

export const deleteFlight = (id: number) =>
  api.delete(`/flights/${id}`);

export const getAvailableSeats = (id: number) =>
  api.get(`/flights/getAvailableSeats/${id}`);

export const rescheduleFlight = (id: number, data: any) =>
  api.post(`/flights/reschedule/${id}`, data);
