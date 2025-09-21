import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { homePath } from '../lib/route';

export default function AuthPage() {
  const { user, loading, role, level, loginEmail, registerEmail, loginGoogle } =
    useAuth();
  const nav = useNavigate();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // sudah login? langsung ke dashboard per peran
  useEffect(() => {
    if (!loading && user) nav(homePath(role), { replace: true });
  }, [user, loading, role, nav]);

  if (!role || !level) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="mb-3">Anda belum memilih peran.</p>
          <Link to="/" className="underline">
            Kembali ke Landing
          </Link>
        </div>
      </div>
    );
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    try {
      if (mode === 'login') await loginEmail(email, password);
      else await registerEmail(name, email, password);
      // sukses → diarahkan oleh useEffect di atas
    } catch (err: any) {
      alert(err?.message || 'Gagal otentikasi.');
    }
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="h-14 flex items-center px-6 bg-white border-b">
        <div className="font-semibold">EDUCORE • Auth</div>
      </header>

      <section className="max-w-md mx-auto px-6 py-10">
        <div className="mb-4 text-sm text-gray-600">
          Peran dipilih: <b>{role.toUpperCase()}</b> •{' '}
          <b>{level.toUpperCase()}</b>
        </div>

        <div className="rounded-2xl border bg-white p-6">
          <div className="flex gap-2 mb-6">
            <button
              onClick={() => setMode('login')}
              className={`px-4 py-2 rounded ${
                mode === 'login' ? 'bg-black text-white' : 'border'
              }`}
            >
              Masuk
            </button>
            <button
              onClick={() => setMode('register')}
              className={`px-4 py-2 rounded ${
                mode === 'register' ? 'bg-black text-white' : 'border'
              }`}
            >
              Daftar
            </button>
          </div>

          <form className="space-y-3" onSubmit={submit}>
            {mode === 'register' && (
              <input
                className="border rounded p-2 w-full"
                placeholder="Nama Lengkap"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            )}
            <input
              className="border rounded p-2 w-full"
              placeholder="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              className="border rounded p-2 w-full"
              placeholder="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="submit"
              className="w-full bg-black text-white py-2 rounded"
            >
              {mode === 'login' ? 'Masuk' : 'Daftar'}
            </button>
          </form>

          <div className="my-4 h-px bg-gray-200" />

          <button
            onClick={loginGoogle}
            className="w-full border py-2 rounded flex items-center justify-center gap-2"
          >
            <img
              src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
              alt=""
              className="w-5 h-5"
            />
            Masuk dengan Google
          </button>
        </div>
      </section>
    </main>
  );
}
