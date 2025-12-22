'use client';

import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import api from '@/services/api';

type Booking = {
  bookingId: number;
  status: string;
  bookedAt: string;
  seat: string;
  flight: {
    flight_no: string;
    source: string;
    destination: string;
    date: string;
    price: number;
  };
};

export default function BookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/bookings/users')
      .then((res) => setBookings(res.data.bookings || []))
      .catch(() => alert('Failed to load bookings'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <Navbar />

      <div className="p-6">
        <h1 className="mb-6 text-2xl font-bold">My Bookings</h1>

        {loading && <p>Loading bookings...</p>}

        {!loading && bookings.length === 0 && (
          <p className="text-gray-500">No bookings found</p>
        )}

        {!loading && bookings.length > 0 && (
          <div className="space-y-4">
            {bookings.map((b) => (
              <div
                key={b.bookingId}
                className="rounded border bg-zinc-800 p-4 shadow-sm"
              >
                <div className="flex justify-between">
                  <div>
                    <p className="font-semibold">
                      {b.flight.flight_no}
                    </p>
                    <p className="text-sm text-gray-600">
                      {b.flight.source} → {b.flight.destination}
                    </p>
                  </div>

                  <span
                    className={`rounded px-3 py-1 text-sm font-medium ${
                      b.status === 'cancelled'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-green-100 text-green-700'
                    }`}
                  >
                    {b.status}
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
                  <p>
                    <b>Date:</b>{' '}
                    {new Date(b.flight.date).toDateString()}
                  </p>
                  <p>
                    <b>Seat:</b> {b.seat}
                  </p>
                  <p>
                    <b>Booked On:</b>{' '}
                    {new Date(b.bookedAt).toLocaleString()}
                  </p>
                  <p>
                    <b>Price:</b> ₹ {b.flight.price}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
