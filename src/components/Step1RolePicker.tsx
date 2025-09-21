'use client';
import { useApp } from '../context/AppContext';

const ROLES = [
  { key: 'guru', label: 'Guru' },
  { key: 'kepsek', label: 'Kepala Sekolah' },
  { key: 'pengawas', label: 'Pengawas' },
] as const;
const LEVELS = ['sd', 'smp', 'sma'] as const;

export default function Step1RolePicker() {
  const { setRoleLevel, setStep } = useApp();

  function pick(
    role: 'guru' | 'kepsek' | 'pengawas',
    level: 'sd' | 'smp' | 'sma'
  ) {
    setRoleLevel(role, level);
    setStep(2);
  }

  return (
    <main className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-extrabold">Pilih Otoritas & Jenjang</h1>
      <p className="text-gray-600 mt-1">
        Silakan pilih peran Anda untuk melanjutkan.
      </p>

      <div className="mt-8 grid md:grid-cols-3 gap-6">
        {ROLES.map((r) => (
          <div key={r.key} className="p-6 rounded-2xl border">
            <h3 className="font-semibold">{r.label}</h3>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {LEVELS.map((lv) => (
                <button
                  key={lv}
                  onClick={() => pick(r.key, lv)}
                  className="px-3 py-2 rounded-xl border hover:bg-gray-50"
                >
                  {lv.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
