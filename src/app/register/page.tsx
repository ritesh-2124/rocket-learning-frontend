'use client';

import { useState } from 'react';
import { registerUser } from '@/services/auth.service';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState<any>({ role: 'user' });

  const register = async () => {
    try {
      await registerUser(form);
      router.push('/login');
    } catch {
      alert('Registration failed');
    }
  };

  return (
    <div className="flex h-screen items-center justify-center">
      <div className="w-96 border p-6">
        <h2 className="mb-4 text-xl font-bold">Register</h2>
        {['name', 'email', 'password'].map((f) => (
          <input key={f}
            className="mb-2 w-full border p-2"
            placeholder={f}
            type={f === 'password' ? 'password' : 'text'}
            onChange={e => setForm({ ...form, [f]: e.target.value })} />
        ))}
        <button onClick={register} className="w-full bg-black p-2 text-white">
          Register
        </button>
      </div>
    </div>
  );
}
