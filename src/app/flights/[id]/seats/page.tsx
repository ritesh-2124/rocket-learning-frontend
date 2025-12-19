'use client';

import { useEffect, useState } from 'react';
import { useParams, useSearchParams, useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import api from '@/services/api';
import { bookTicket } from '@/services/booking.service';

type Seat = {
  id: number;
  seat_number: string;
  is_booked: boolean;
};

export default function SeatSelectionPage() {
  const { id } = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();

  // Flight info from previous page (query params)
  const airline = searchParams.get('airline');
  const flightNo = searchParams.get('flight_no');
  const source = searchParams.get('source');
  const destination = searchParams.get('destination');
  const date = searchParams.get('date');
  const price = searchParams.get('price');

  const [seats, setSeats] = useState<Seat[]>([]);
  const [selectedSeatId, setSelectedSeatId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(false);

  // Fetch seats
  useEffect(() => {
    if (!id) return;

    api
      .get(`/flights/getAvailableSeats/${id}`)
      .then((res) => setSeats(res.data))
      .catch(() => alert('Failed to load seats'))
      .finally(() => setLoading(false));
  }, [id]);

  // Allow ONLY one seat selection
  const selectSeat = (seatId: number) => {
    setSelectedSeatId(seatId);
  };

  // Book selected seat
  const bookSeat = async () => {
    try {
      if (!selectedSeatId) {
        alert('Please select a seat');
        return;
      }

      setBooking(true);

      await bookTicket({
        flightId: Number(id),
        seatsBooked: selectedSeatId, // ✅ EXACT seat ID
      });

      alert('🎉 Booking successful!');
      router.push('/bookings');
    } catch (err: any) {
      alert(err.response?.data?.message || 'Booking failed');
    } finally {
      setBooking(false);
    }
  };

  return (
    <>
      <Navbar />

      <div className="p-6">
        <h1 className="mb-4 text-2xl font-bold">Seat Selection</h1>

        {/* ✈️ Flight Summary */}
        <div className="mb-6 rounded border bg-zinc-800 p-4">
          <p className="font-semibold">
            {airline} ({flightNo})
          </p>
          <p>
            {source} → {destination}
          </p>
          <p>Date: {date ? new Date(date).toDateString() : '-'}</p>
          <p className="font-bold">Price per seat: ₹ {price}</p>
        </div>

        {loading && <p>Loading seats...</p>}

        {!loading && (
          <>
            {/* 🪑 Seat Grid */}
            <div className="grid grid-cols-5 gap-4">
              {seats.map((seat) => {
                const isSelected = selectedSeatId === seat.id;

                return (
                  <button
                    key={seat.id}
                    disabled={seat.is_booked || booking}
                    onClick={() => selectSeat(seat.id)}
                    className={`rounded border p-3 text-center font-medium transition
                      ${
                        seat.is_booked
                          ? 'cursor-not-allowed bg-gray-300 text-gray-600'
                          : isSelected
                          ? 'bg-black text-white'
                          : 'hover:bg-gray-100'
                      }`}
                  >
                    {seat.seat_number}
                  </button>
                );
              })}
            </div>

            {/* ✅ Booking Summary */}
            <div className="mt-6 rounded border p-4">
              <p>
                Selected Seat:{' '}
                <b>
                  {selectedSeatId
                    ? seats.find((s) => s.id === selectedSeatId)?.seat_number
                    : 'None'}
                </b>
              </p>

              <p className="mt-1">
                Total Price: <b>₹ {selectedSeatId ? price : 0}</b>
              </p>

              <button
                onClick={bookSeat}
                disabled={!selectedSeatId || booking}
                className={`mt-4 px-6 py-2 text-white ${
                  selectedSeatId && !booking
                    ? 'bg-black hover:bg-zinc-800'
                    : 'cursor-not-allowed bg-gray-400'
                }`}
              >
                {booking ? 'Booking...' : 'Book Seat'}
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}
