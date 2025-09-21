import { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { homePath } from '../lib/route';

export default function Dashboard() {
  const { user, role, level, logout } = useAuth();
  const nav = useNavigate();

  useEffect(() => {
    if (user && role) nav(homePath(role), { replace: true });
  }, [user, role, nav]);

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="h-14 flex items-center px-6 bg-white border-b justify-between">
        <div className="font-semibold">EDUCORE • Dashboard</div>
        <div className="flex items-center gap-3 text-sm">
          <span>{user?.name || user?.email}</span>
          <button onClick={logout} className="border px-3 py-1 rounded">
            Keluar
          </button>
        </div>
      </header>

      <section className="max-w-4xl mx-auto px-6 py-10">
        <h1 className="text-2xl font-bold mb-2">Selamat datang!</h1>
        <p className="text-gray-600 mb-6">
          Peran aktif: <b>{(role || '').toUpperCase()}</b> •{' '}
          <b>{(level || '').toUpperCase()}</b>
        </p>

        <div className="rounded-2xl border bg-white p-6">
          Ini halaman placeholder. Jika tidak otomatis dialihkan, pilih manual:
          <ul className="list-disc ml-6 mt-2">
            <li>
              <Link to="/teacher" className="underline">
                Dashboard Guru
              </Link>
            </li>
            <li>
              <Link to="/kepsek" className="underline">
                Dashboard Kepsek
              </Link>
            </li>
            <li>
              <Link to="/pengawas" className="underline">
                Dashboard Pengawas
              </Link>
            </li>
          </ul>
        </div>
      </section>
    </main>
  );
}
