'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function Navbar() {
  const router = useRouter();

  const logout = () => {
    localStorage.removeItem('token');
    router.push('/login');
  };

  return (
    <nav className="flex gap-4 border-b p-4">
      <Link href="/flights">Flights</Link>
      <Link href="/bookings">Bookings</Link>
      <Link href="/admin/flights">Admin</Link>
      <button onClick={logout} className="ml-auto text-red-600">
        Logout
      </button>
    </nav>
  );
}
