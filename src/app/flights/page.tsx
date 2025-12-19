'use client';

import { SetStateAction, useEffect, useState } from 'react';
import { getFlights } from '@/services/flight.service';
import Navbar from '@/components/Navbar';

export default function FlightsPage() {
  const [flights, setFlights] = useState<any[]>([]);

  useEffect(() => {
    getFlights().then((res: { data: { data: SetStateAction<any[]>; }; }) => setFlights(res.data.data));
  }, []);

  return (
    <>
      <Navbar />
      <div className="p-6">
        <h1 className="mb-4 text-2xl font-bold">Flights</h1>
        {flights.map(f => (
          <div key={f.id} className="mb-3 border p-4">
            <b>{f.airline}</b> ({f.flight_no})<br />
            {f.source} → {f.destination}<br />
            ₹{f.price}
          </div>
        ))}
      </div>
    </>
  );
}
