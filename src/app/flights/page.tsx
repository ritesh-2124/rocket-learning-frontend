'use client';

import { useEffect, useState } from 'react';
import { getFlights } from '@/services/flight.service';
import Navbar from '@/components/Navbar';

export default function FlightsPage() {
  const [flights, setFlights] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  // Search form state
  const [source, setSource] = useState('');
  const [destination, setDestination] = useState('');
  const [date, setDate] = useState('');

  const canSearch = source && destination && date;

const searchFlights = async () => {
  try {
    setLoading(true);
    const res = await getFlights({
      source,
      destination,
      date,
      pageSize: 5,
    });

    // ✅ FIXED HERE
    setFlights(res.data.flights || []);
  } catch (err) {
    alert('Failed to fetch flights');
  } finally {
    setLoading(false);
  }
};


  return (
    <>
      <Navbar />

      <div className="p-6">
        <h1 className="mb-6 text-2xl font-bold">Search Flights</h1>

        {/* 🔍 Search Form */}
        <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-4">
          <input
            className="border p-2"
            placeholder="Source (e.g. kota)"
            value={source}
            onChange={(e) => setSource(e.target.value)}
          />

          <input
            className="border p-2"
            placeholder="Destination (e.g. delhi)"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
          />

          <input
            type="date"
            className="border p-2"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <button
            disabled={!canSearch || loading}
            onClick={searchFlights}
            className={`p-2 text-white ${
              canSearch
                ? 'bg-black hover:bg-zinc-800'
                : 'cursor-not-allowed bg-gray-400'
            }`}
          >
            {loading ? 'Searching...' : 'Search'}
          </button>
        </div>

        {/* ✈️ Results */}
        <div>
          {flights.length === 0 && !loading && (
            <p className="text-gray-500">No flights found</p>
          )}

          {flights.map((f) => (
            <div key={f.id} className="mb-3 rounded border p-4">
              <p className="font-semibold">
                {f.airline} ({f.flight_no})
              </p>
              <p>
                {f.source} → {f.destination}
              </p>
              <p>Date: {f.date}</p>
              <p className="font-bold">₹ {f.price}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
