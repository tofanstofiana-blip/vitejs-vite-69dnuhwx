import { useEffect, useMemo, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { listReflections, listRubricTeacher } from '../../lib/db';
import { weekKey } from '../../lib/period';
import StatCard from '../../components/ui/StatCard';
import { exportTeacherArchive } from '../../lib/pdf';

/** Komponen LineTrend lama tetap dipakai jika sudah ada.
 *  Jika tidak ada, silakan tampilkan placeholder sederhana. */
import LineTrend from '../../components/LineTrend';

export default function TeacherDashboard() {
  const { user } = useAuth();
  const [refl, setRefl] = useState<any[]>([]);
  const [rubr, setRubr] = useState<any[]>([]);

  const teacherName = user?.name || user?.email || '';

  useEffect(() => {
    if (!user) return;
    (async () => {
      const r1 = await listReflections(user.$id);
      setRefl(r1.documents);
      const r2 = await listRubricTeacher(teacherName);
      setRubr(r2.documents);
    })();
  }, [user, teacherName]);

  const avgRubric = useMemo(() => {
    if (rubr.length === 0) return 0;
    const s = rubr.reduce((a, b) => a + (b.avg || 0), 0) / rubr.length;
    return Math.round(s * 100) / 100;
  }, [rubr]);

  const trend = useMemo(() => {
    const map = new Map<string, number[]>();
    if (rubr.length) {
      for (const d of rubr) {
        const wk = weekKey(new Date(d.dateISO));
        const arr = map.get(wk) || [];
        arr.push(d.avg);
        map.set(wk, arr);
      }
    } else {
      for (const r of refl) {
        const wk = weekKey(new Date(r.dateISO));
        const arr = map.get(wk) || [];
        arr.push(r.rating);
        map.set(wk, arr);
      }
    }
    return Array.from(map.entries())
      .sort()
      .map(([x, arr]) => ({
        x,
        y:
          Math.round((arr.reduce((a, b) => a + b, 0) / arr.length) * 100) / 100,
      }));
  }, [rubr, refl]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Ringkasan</h2>
        <button
          onClick={() => user && exportTeacherArchive(user.$id, teacherName)}
          className="border px-3 py-2 rounded hover:bg-gray-50 dark:hover:bg-neutral-800"
        >
          ⬇️ Unduh Arsip PDF
        </button>
      </div>

      <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
        <StatCard
          title="Skor Rata-Rata Rubrik"
          value={avgRubric.toFixed(2)}
          subtitle="Skala 1–5"
        />
        <StatCard
          title="Refleksi Guru"
          value={refl.length}
          subtitle="Entri aktif"
        />
        <StatCard
          title="Observasi (Rubrik Kepsek)"
          value={rubr.length}
          subtitle="Bulan berjalan"
        />
        {/* Slot tambahan jika diperlukan */}
      </div>

      <div className="rounded-xl border dark:border-neutral-800 bg-white dark:bg-neutral-950 p-4">
        <LineTrend data={trend} title="Tren Skor Observasi (Mingguan)" />
      </div>

      <section className="rounded-xl border dark:border-neutral-800 bg-white dark:bg-neutral-950 p-4">
        <h3 className="font-semibold mb-2">Rekomendasi Singkat</h3>
        <div className="grid md:grid-cols-3 gap-4 text-sm">
          <ul className="list-disc ml-5">
            <li>Kejelasan tujuan pembelajaran</li>
            <li>Aktivasi partisipasi siswa</li>
          </ul>
          <ul className="list-disc ml-5">
            <li>Umpan balik formatif tepat waktu</li>
            <li>Pendalaman refleksi</li>
          </ul>
          <ul className="list-disc ml-5">
            <li>Mini-conference untuk revisi karya</li>
            <li>Dokumentasi bukti belajar yang rapih</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
