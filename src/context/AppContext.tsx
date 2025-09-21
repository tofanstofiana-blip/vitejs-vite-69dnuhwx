import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { account } from '../lib/appwrite';
import type { Models } from 'appwrite';

export type Role = 'guru' | 'kepsek' | 'pengawas';
export type Level = 'sd' | 'smp' | 'sma';

type Ctx = {
  user: Models.User<Models.Preferences> | null;
  loading: boolean;

  role: Role | null;
  level: Level | null;
  setRoleLevel: (r: Role, l: Level) => void;
  clearRoleLevel: () => void;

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

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<Models.User<Models.Preferences> | null>(
    null
  );
  const [loading, setLoading] = useState(true);
  const [role, setRole] = useState<Role | null>(null);
  const [level, setLevel] = useState<Level | null>(null);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        setUser(await account.get());
      } catch {
        setUser(null);
      }
      const r = localStorage.getItem('edu.role') as Role | null;
      const l = localStorage.getItem('edu.level') as Level | null;
      if (r && l) {
        setRole(r);
        setLevel(l);
      }
      setLoading(false);
    })();
  }, []);

  function setRoleLevel(r: Role, l: Level) {
    setRole(r);
    setLevel(l);
    localStorage.setItem('edu.role', r);
    localStorage.setItem('edu.level', l);
  }
  function clearRoleLevel() {
    setRole(null);
    setLevel(null);
    localStorage.removeItem('edu.role');
    localStorage.removeItem('edu.level');
  }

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
      setUser(await account.get());
    } catch {
      setUser(null);
    }
  }
  async function logout() {
    try {
      await account.deleteSessions();
    } catch {}
    setUser(null);
  }

  const value = useMemo(
    () => ({
      user,
      loading,
      role,
      level,
      setRoleLevel,
      clearRoleLevel,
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
