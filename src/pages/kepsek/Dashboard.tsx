import NumberCard from "../../components/NumberCard";

export default function KepsekDashboard() {
  return (
    <div className="space-y-4">
      <div className="grid md:grid-cols-3 gap-4">
        <NumberCard title="Supervisi Bulan Ini" value={3} subtitle="Entri rubrik" />
        <NumberCard title="Catatan Supervisi" value={5} />
        <NumberCard title="Rata-rata Skor Guru" value={"3.7"} />
      </div>

      <section className="rounded-xl border bg-white p-4">
        <h3 className="font-semibold mb-2">Informasi</h3>
        <p className="text-sm text-gray-600">Gunakan menu “Rubrik Evaluasi Guru” untuk menilai guru. Periode otomatis bulanan.</p>
      </section>
    </div>
  );
}
