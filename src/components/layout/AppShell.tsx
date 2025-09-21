import { ReactNode } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../hooks/useTheme';

type NavItem = { label: string; to: string; exact?: boolean };

export default function AppShell({
  title,
  roleLabel,
  nav,
  children,
}: {
  title: string;
  roleLabel: string;
  nav: NavItem[];
  children: ReactNode;
}) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const loc = useLocation();
  const { theme, toggle } = useTheme();

  const isActive = (it: NavItem) =>
    it.exact
      ? loc.pathname === it.to
      : loc.pathname === it.to || loc.pathname.startsWith(it.to + '/');

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-neutral-950 dark:text-neutral-100">
      {/* Topbar */}
      <header className="sticky top-0 z-40 h-14 bg-white/90 dark:bg-neutral-900/80 backdrop-blur border-b border-border dark:border-border-dark">
        <div className="max-w-screen-2xl mx-auto h-14 px-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/" className="font-semibold tracking-wide">
              EDUCORE
            </Link>
            <span className="text-sm text-gray-400">•</span>
            <span className="text-sm">{title}</span>
            <span className="text-[10px] px-2 py-1 rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-200">
              {roleLabel}
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <button
              onClick={toggle}
              className="px-3 py-1 rounded border border-border dark:border-border-dark hover:bg-gray-50 dark:hover:bg-neutral-800"
              title="Toggle theme"
            >
              {theme === 'dark' ? 'Light' : 'Dark'}
            </button>
            <button
              onClick={() => navigate('/')}
              className="px-3 py-1 rounded border border-border dark:border-border-dark hover:bg-gray-50 dark:hover:bg-neutral-800"
            >
              🏠 Landing
            </button>
            <span className="hidden md:inline text-gray-500 dark:text-neutral-400">
              {user?.name || user?.email}
            </span>
            <button
              onClick={async () => {
                await logout();
                navigate('/auth');
              }}
              className="px-3 py-1 rounded border border-border dark:border-border-dark hover:bg-gray-50 dark:hover:bg-neutral-800"
            >
              Keluar
            </button>
          </div>
        </div>
      </header>

      {/* Body */}
      <div className="max-w-screen-2xl mx-auto px-4 py-6 grid md:grid-cols-[260px_1fr] gap-6">
        {/* Sidebar */}
        <aside className="rounded-2xl border border-border dark:border-border-dark bg-card dark:bg-card-dark p-3 shadow-card dark:shadow-card-dark">
          <div className="font-semibold mb-3">Navigasi</div>
          <nav className="flex flex-col gap-1">
            {nav.map((it) => (
              <Link
                key={it.to}
                to={it.to}
                className={
                  'px-3 py-2 rounded-lg transition-colors ' +
                  (isActive(it)
                    ? 'bg-blue-600 text-white'
                    : 'hover:bg-gray-100 dark:hover:bg-neutral-800')
                }
              >
                {it.label}
              </Link>
            ))}
          </nav>
        </aside>

        {/* Content */}
        <main className="space-y-6">{children}</main>
      </div>

      <footer className="text-xs text-gray-500 dark:text-neutral-500 px-6 py-8 max-w-screen-2xl mx-auto">
        © {new Date().getFullYear()} Tim Pengembang EDUCORE • Dibuat dengan
        Appwrite + React
      </footer>
    </div>
  );
}
