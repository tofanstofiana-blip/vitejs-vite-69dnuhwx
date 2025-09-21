'use client';
import { useApp } from '../context/AppContext';

export default function Step5Logout() {
  const { reset } = useApp();
  return (
    <main className="p-6 text-center space-y-3">
      <h1 className="text-2xl font-bold">Anda telah keluar</h1>
      <button onClick={reset} className="bg-black text-white px-4 py-2 rounded">
        Kembali ke Otoritas
      </button>
    </main>
  );
}
