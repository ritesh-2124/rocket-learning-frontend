import api from './api';

export const bookTicket = (data: {
  flightId: number;
  seatsBooked: number;
}) => api.post('/bookings', data);

export const getBookingById = (id: number) =>
  api.get(`/bookings/${id}`);

export const cancelBooking = (id: number, seatsBooked: number) =>
  api.post(`/bookings/cancel/${id}`, { seatsBooked });

///user/bookings

export const getUserBookings = () =>
  api.get('/users/bookings');