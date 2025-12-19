'use client';

import { createFlight } from '@/services/flight.service';
import Navbar from '@/components/Navbar';

export default function AdminFlightsPage() {
  const create = async () => {
    await createFlight({
      airline: 'Indigo',
      flight_no: 'A123',
      source: 'Delhi',
      destination: 'Mumbai',
      date: '2025-05-01',
      departure_time: '10:00 AM',
      arrival_time: '12:00 PM',
      total_seats: 20,
      price: 3000,
    });
    alert('Flight created');
  };

  return (
    <>
      <Navbar />
      <div className="p-6">
        <h1 className="mb-4 text-2xl font-bold">Admin – Flights</h1>
        <button onClick={create} className="bg-black p-2 text-white">
          Create Dummy Flight
        </button>
      </div>
    </>
  );
}
