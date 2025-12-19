'use client';

import { useState } from 'react';
import { loginUser } from '@/services/auth.service';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const login = async () => {
    try {
      const res = await loginUser({ email, password });
     const token = res.data.token;

// For Next.js middleware
document.cookie = `token=${token}; path=/`;

// For API calls (Axios)
localStorage.setItem('token', token);

      router.push('/flights');
    } catch {
      alert('Invalid credentials');
    }
  };

  return (
    <div className="flex h-screen items-center justify-center">
      <div className="w-96 border p-6">
        <h2 className="mb-4 text-xl font-bold">Login</h2>
        <input className="mb-2 w-full border p-2"
          placeholder="Email" onChange={e => setEmail(e.target.value)} />
        <input className="mb-4 w-full border p-2"
          type="password" placeholder="Password"
          onChange={e => setPassword(e.target.value)} />
        <button onClick={login} className="w-full bg-black p-2 text-white">
          Login
        </button>
      </div>
    </div>
  );
}
