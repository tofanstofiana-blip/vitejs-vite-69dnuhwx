import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { account } from '../lib/appwrite';
import { useAuth } from '../context/AuthContext';
import { homePath } from '../lib/route';

export default function AuthCallback() {
  const nav = useNavigate();
  const { role, refreshUser } = useAuth();

  useEffect(() => {
    (async () => {
      try {
        await account.get(); // sesi Google sudah dibuat oleh Appwrite
        await refreshUser(); // sinkronkan ke context
        nav(homePath(role), { replace: true });
      } catch {
        nav('/auth', { replace: true });
      }
    })();
  }, [nav, role, refreshUser]);

  return <div className="p-6">Memproses masuk dengan Google…</div>;
}
