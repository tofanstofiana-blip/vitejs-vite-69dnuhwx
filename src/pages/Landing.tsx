import { useNavigate } from 'react-router-dom';
import { useAuth, Role, Level } from '../context/AuthContext';
import { homePath } from '../lib/route';

function RoleCard({
  title,
  icon,
  onPick,
}: {
  title: string;
  icon: string;
  onPick: (l: Level) => void;
}) {
  return (
    <div className="rounded-2xl border p-5 bg-white hover:shadow-md transition">
      <div className="text-2xl mb-3">{icon}</div>
      <div className="font-semibold mb-3">{title}</div>
      <div className="flex gap-2">
        {(['sd', 'smp', 'sma'] as Level[]).map((l) => (
          <button
            key={l}
            onClick={() => onPick(l)}
            className="px-4 py-2 rounded-full border hover:bg-gray-50"
          >
            {l.toUpperCase()}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Landing() {
  const { user, role, level, pickRoleLevel, saveAccountRole, logout } =
    useAuth();
  const nav = useNavigate();

  // Handler pemilihan
  const pick = (r: Role) => (l: Level) => {
    // 1) Belum login → simpan sementara & ke auth
    if (!user) {
      pickRoleLevel(r, l);
      nav('/auth');
      return;
    }
    // 2) Sudah login & BELUM punya role di prefs → tetapkan resmi
    if (user && (!role || !level)) {
      saveAccountRole(r, l).then(() => nav(homePath(r)));
      return;
    }
    // 3) Sudah login & SUDAH punya role → tolak penggantian
    alert(
      `Anda sudah login sebagai ${role?.toUpperCase()} • ${level?.toUpperCase()}.\nKeluar terlebih dahulu jika ingin mengganti peran.`
    );
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="h-14 flex items-center justify-between px-6 bg-white border-b">
        <div className="font-semibold">EDUCORE</div>
        <div className="flex items-center gap-2 text-sm">
          {user ? (
            <>
              <span className="text-gray-500">{user.name || user.email}</span>
              <button
                onClick={async () => {
                  await logout();
                }}
                className="border px-3 py-1 rounded"
              >
                Keluar
              </button>
            </>
          ) : (
            <button
              onClick={() => nav('/auth')}
              className="border px-3 py-1 rounded"
            >
              Masuk
            </button>
          )}
        </div>
      </header>

      <section className="max-w-5xl mx-auto px-6 py-10">
        <h1 className="text-2xl font-bold mb-2">Pilih Otoritas & Jenjang</h1>
        {!user && (
          <p className="text-gray-600 mb-6">
            Pilih peran Anda untuk melanjutkan ke halaman masuk.
          </p>
        )}
        {user && (!role || !level) && (
          <p className="text-gray-600 mb-6">
            Anda sudah login, tetapi belum menetapkan peran. Silakan pilih peran
            resmi Anda (sekali saja).
          </p>
        )}
        {user && role && level && (
          <div className="rounded-xl border bg-white p-4 mb-6">
            <div className="text-sm">
              Anda login sebagai <b>{role.toUpperCase()}</b> •{' '}
              <b>{level.toUpperCase()}</b>.
              <button
                onClick={() => nav(homePath(role))}
                className="ml-2 underline"
              >
                Buka Dashboard
              </button>
              <span className="ml-2 text-gray-500">
                (Untuk ganti peran, silakan <b>Keluar</b> terlebih dahulu.)
              </span>
            </div>
          </div>
        )}

        <div className="grid md:grid-cols-3 gap-4">
          <RoleCard title="Guru" icon="👩‍🏫" onPick={pick('guru')} />
          <RoleCard title="Kepala Sekolah" icon="🏫" onPick={pick('kepsek')} />
          <RoleCard title="Pengawas" icon="🛡️" onPick={pick('pengawas')} />
        </div>
      </section>
    </main>
  );
}
