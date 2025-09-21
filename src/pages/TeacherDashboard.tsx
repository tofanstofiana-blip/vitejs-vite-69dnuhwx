import { useApp } from "../context/AppContext";
import NumberCard from "../components/NumberCard";
import LineTrend from "../components/LineTrend";

export default function TeacherDashboard() {
  const { avgScore, docs, reflections, compliance, trend } = useApp();

  return (
    <div className="space-y-4">
      {/* cards */}
      <div className="grid md:grid-cols-4 gap-4">
        <NumberCard title="Skor Rata-Rata Rubrik" value={avgScore.toFixed(2)} subtitle="Skala 1–5" />
        <NumberCard title="Dokumentasi Pelajaran" value={docs.length} subtitle="Bulan berjalan" />
        <NumberCard title="Refleksi Guru" value={reflections.length} subtitle="Entri aktif" />
        <NumberCard title="Kepatuhan" value={`${compliance}%`} subtitle="Dokumentasi + Refleksi" />
      </div>

      <LineTrend data={trend} />

      {/* Ringkasan teks (dummy, bisa diisi dari analitik nanti) */}
      <section className="rounded-xl border bg-white dark:bg-zinc-900 dark:border-zinc-800 p-4">
        <h3 className="font-semibold mb-3">Ringkasan</h3>
        <div className="grid md:grid-cols-3 gap-6 text-sm">
          <div>
            <div className="font-semibold">Aspek Kuat</div>
            <ul className="list-disc ml-4 mt-1 space-y-1">
              <li>Kejelasan tujuan</li>
              <li>Keterlibatan siswa</li>
            </ul>
          </div>
          <div>
            <div className="font-semibold">Perlu Perbaikan</div>
            <ul className="list-disc ml-4 mt-1 space-y-1">
              <li>Umpan balik tepat waktu</li>
              <li>Pendalaman refleksi</li>
            </ul>
          </div>
          <div>
            <div className="font-semibold">Rekomendasi</div>
            <ul className="list-disc ml-4 mt-1 space-y-1">
              <li>Gunakan umpan balik formatif spesifik</li>
              <li>Mini-conference revisi</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
