import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { account } from '../lib/appwrite';
import type { Models } from 'appwrite';

export type Role = 'guru' | 'kepsek' | 'pengawas';
export type Level = 'sd' | 'smp' | 'sma';

type Ctx = {
  user: Models.User<Models.Preferences> | null;
  loading: boolean;

  // Peran/jenjang efektif (setelah login: dari Account Preferences)
  role: Role | null;
  level: Level | null;

  // --- Pemilihan peran sebelum login (sementara) ---
  pickRoleLevel: (r: Role, l: Level) => void; // sebelum login
  clearPickedRole: () => void;

  // --- Penetapan peran resmi (setelah login; sekali saja) ---
  saveAccountRole: (r: Role, l: Level) => Promise<void>;

  // Auth
  loginEmail: (email: string, password: string) => Promise<void>;
  registerEmail: (
    name: string,
    email: string,
    password: string
  ) => Promise<void>;
  loginGoogle: () => void;
  refreshUser: () => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<Ctx>({} as any);
export const useAuth = () => useContext(AuthContext);

// key local storage untuk pemilihan awal
const LS_ROLE = 'edu.role';
const LS_LEVEL = 'edu.level';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<Models.User<Models.Preferences> | null>(
    null
  );
  const [loading, setLoading] = useState(true);
  const [role, setRole] = useState<Role | null>(null);
  const [level, setLevel] = useState<Level | null>(null);

  // Ambil sesi & preferences saat start
  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const me = await account.get();
        setUser(me);
        const prefs: any = me.prefs || {};
        const prefRole = (prefs.role as Role) || null;
        const prefLevel = (prefs.level as Level) || null;
        setRole(prefRole);
        setLevel(prefLevel);
        // jika sudah login, hapus pilihan lokal agar tidak bentrok
        localStorage.removeItem(LS_ROLE);
        localStorage.removeItem(LS_LEVEL);
      } catch {
        setUser(null);
        // belum login → muat pilihan lokal (untuk mengarahkan ke /auth)
        const r = localStorage.getItem(LS_ROLE) as Role | null;
        const l = localStorage.getItem(LS_LEVEL) as Level | null;
        if (r && l) {
          setRole(r);
          setLevel(l);
        }
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // --- sebelum login: simpan pilihan sementara ---
  function pickRoleLevel(r: Role, l: Level) {
    if (user) return; // setelah login tidak boleh
    setRole(r);
    setLevel(l);
    localStorage.setItem(LS_ROLE, r);
    localStorage.setItem(LS_LEVEL, l);
  }
  function clearPickedRole() {
    if (user) return;
    setRole(null);
    setLevel(null);
    localStorage.removeItem(LS_ROLE);
    localStorage.removeItem(LS_LEVEL);
  }

  // --- setelah login: tetapkan peran resmi ke Account Preferences ---
  async function saveAccountRole(r: Role, l: Level) {
    if (!user) throw new Error('Harus login untuk menetapkan peran.');
    await account.updatePrefs({ role: r, level: l });
    const me = await account.get();
    setUser(me);
    const prefs: any = me.prefs || {};
    setRole((prefs.role as Role) || null);
    setLevel((prefs.level as Level) || null);
  }

  // --- Auth helpers ---
  async function loginEmail(email: string, password: string) {
    await account.createEmailSession(email, password);
    await refreshUser();
  }
  async function registerEmail(name: string, email: string, password: string) {
    await account.create('unique()', email, password, name);
    await account.createEmailSession(email, password);
    await refreshUser();
  }
  function loginGoogle() {
    const success = new URL(
      import.meta.env.VITE_OAUTH_SUCCESS_URL || '/auth/callback',
      window.location.origin
    ).toString();
    const failure = new URL(
      import.meta.env.VITE_OAUTH_FAILURE_URL || '/auth/callback',
      window.location.origin
    ).toString();
    account.createOAuth2Session('google', success, failure);
  }
  async function refreshUser() {
    try {
      const me = await account.get();
      setUser(me);
      const prefs: any = me.prefs || {};
      setRole((prefs.role as Role) || null);
      setLevel((prefs.level as Level) || null);
      localStorage.removeItem(LS_ROLE);
      localStorage.removeItem(LS_LEVEL);
    } catch {
      setUser(null);
    }
  }
  async function logout() {
    try {
      await account.deleteSessions();
    } catch {}
    setUser(null);
    setRole(null);
    setLevel(null);
    // boleh memilih peran lagi untuk login berikutnya
    localStorage.removeItem(LS_ROLE);
    localStorage.removeItem(LS_LEVEL);
  }

  const value = useMemo(
    () => ({
      user,
      loading,
      role,
      level,
      pickRoleLevel,
      clearPickedRole,
      saveAccountRole,
      loginEmail,
      registerEmail,
      loginGoogle,
      refreshUser,
      logout,
    }),
    [user, loading, role, level]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// --- Kompat alias agar kode lama yang memanggil setRoleLevel tetap jalan ---
export const setRoleLevel = (r: Role, l: Level) => {
  console.warn(
    'setRoleLevel() deprecated → gunakan pickRoleLevel() sebelum login, atau saveAccountRole() setelah login.'
  );
};
