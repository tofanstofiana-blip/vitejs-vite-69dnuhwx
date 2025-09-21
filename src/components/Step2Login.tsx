'use client';
import { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function Step2Login() {
  const { setStep } = useApp();
  const [email, setEmail] = useState('');
  const [pwd, setPwd] = useState('');

  function login(e: React.FormEvent) {
    e.preventDefault();
    // TODO: ganti ke Appwrite account.createEmailPasswordSession
    setStep(3);
  }

  return (
    <main className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-bold">Masuk / Registrasi</h1>
      <form onSubmit={login} className="mt-4 space-y-3">
        <input
          className="border p-2 w-full"
          placeholder="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          className="border p-2 w-full"
          placeholder="Kata sandi"
          type="password"
          value={pwd}
          onChange={(e) => setPwd(e.target.value)}
          required
        />
        <button className="bg-black text-white px-4 py-2 rounded w-full">
          Masuk
        </button>
      </form>
      <button
        onClick={() => setStep(3)}
        className="mt-4 border px-4 py-2 rounded w-full"
      >
        Masuk dengan Google (mock)
      </button>
    </main>
  );
}
