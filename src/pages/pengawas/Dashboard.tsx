import NumberCard from "../../components/NumberCard";

export default function PengawasDashboard() {
  return (
    <div className="space-y-4">
      <div className="grid md:grid-cols-3 gap-4">
        <NumberCard title="Evaluasi Semester Ini" value={2} />
        <NumberCard title="Sekolah Dibina" value={5} />
        <NumberCard title="Rata-rata Skor Kepsek" value={"3.8"} />
      </div>

      <section className="rounded-xl border bg-white p-4">
        <h3 className="font-semibold mb-2">Informasi</h3>
        <p className="text-sm text-gray-600">Gunakan menu “Rubrik Evaluasi Kepsek” untuk menilai kepala sekolah. Periode otomatis per semester.</p>
      </section>
    </div>
  );
}
