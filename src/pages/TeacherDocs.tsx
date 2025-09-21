import { useState } from "react";
import { useApp } from "../context/AppContext";

export default function TeacherDocs() {
  const { addDoc, docs } = useApp();

  const [dateISO, setDateISO] = useState<string>(new Date().toISOString().slice(0,10));
  const [className, setClassName] = useState("Kelas 7A");
  const [topic, setTopic] = useState("");
  const [goals, setGoals] = useState("");
  const [materials, setMaterials] = useState("");
  const [hasDocs, setHasDocs] = useState<boolean>(false);

  function submit() {
    if (!topic.trim()) return alert("Topik tidak boleh kosong.");
    addDoc({
      dateISO: new Date(dateISO).toISOString(),
      className: className.replace(/^Kelas\s+/,""),
      topic, goals, materials, hasDocs
    });
    setTopic(""); setGoals(""); setMaterials(""); setHasDocs(false);
    alert("Dokumentasi tersimpan (demo).");
  }

  return (
    <div className="space-y-4">
      <section className="rounded-xl border bg-white dark:bg-zinc-900 dark:border-zinc-800 p-4">
        <h3 className="font-semibold mb-4">Dokumentasi Mengajar</h3>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="block text-sm">Tanggal</label>
            <input type="date" className="w-full border rounded p-2 dark:bg-zinc-900"
              value={dateISO} onChange={(e)=>setDateISO(e.target.value)} />
          </div>

          <div className="space-y-2">
            <label className="block text-sm">Kelas</label>
            <select className="w-full border rounded p-2 dark:bg-zinc-900"
              value={className} onChange={(e)=>setClassName(e.target.value)}>
              <option>Kelas 7A</option>
              <option>Kelas 8B</option>
              <option>Kelas 9C</option>
            </select>
          </div>

          <div className="space-y-2 md:col-span-2">
            <label className="block text-sm">Topik</label>
            <input className="w-full border rounded p-2 dark:bg-zinc-900"
              placeholder="Menulis Teks Eksposisi"
              value={topic} onChange={(e)=>setTopic(e.target.value)} />
          </div>

          <div className="space-y-2 md:col-span-2">
            <label className="block text-sm">Tujuan</label>
            <textarea className="w-full border rounded p-2 dark:bg-zinc-900" rows={2}
              placeholder="Siswa mampu menyusun tesis, argumen, penegasan ulang"
              value={goals} onChange={(e)=>setGoals(e.target.value)} />
          </div>

          <div className="space-y-2 md:col-span-2">
            <label className="block text-sm">Materi/Media</label>
            <textarea className="w-full border rounded p-2 dark:bg-zinc-900" rows={2}
              placeholder="Contoh teks, lembar rubrik siswa"
              value={materials} onChange={(e)=>setMaterials(e.target.value)} />
          </div>

          <label className="inline-flex items-center gap-2 md:col-span-2">
            <input type="checkbox" checked={hasDocs} onChange={(e)=>setHasDocs(e.target.checked)} />
            <span>Dokumen (RPP/Bukti) tersedia</span>
          </label>

          <div className="md:col-span-2 text-right">
            <button onClick={submit} className="bg-blue-600 text-white px-4 py-2 rounded">
              💾 Simpan Dokumentasi
            </button>
          </div>
        </div>
      </section>

      <section className="rounded-xl border bg-white dark:bg-zinc-900 dark:border-zinc-800 p-4">
        <h3 className="font-semibold mb-3">Riwayat Dokumentasi</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left border-b dark:border-zinc-800">
                <th className="py-2">Tanggal</th>
                <th>Kelas</th>
                <th>Topik</th>
                <th>Tujuan</th>
                <th>Dokumen</th>
              </tr>
            </thead>
            <tbody>
              {docs.length === 0 && (
                <tr><td colSpan={5} className="py-6 text-center text-gray-500">Belum ada data.</td></tr>
              )}
              {docs.map((d, idx)=>(
                <tr key={idx} className="border-b last:border-b-0 dark:border-zinc-800">
                  <td className="py-2">{new Date(d.dateISO).toLocaleDateString("id-ID")}</td>
                  <td>{d.className}</td>
                  <td>{d.topic}</td>
                  <td>{d.goals}</td>
                  <td>{d.hasDocs ? "Ya" : "Tidak"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
