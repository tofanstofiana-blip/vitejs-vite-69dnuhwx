import { useState } from "react";
import { useApp } from "../context/AppContext";

export default function TeacherReflections() {
  const { addReflection, reflections, docs } = useApp();
  const [dateISO, setDateISO] = useState<string>(new Date().toISOString().slice(0,10));
  const [sessionTitle, setSessionTitle] = useState<string>(docs[0]?.topic ?? "");
  const [rating, setRating] = useState<number>(3);
  const [notes, setNotes] = useState<string>("");

  function submit() {
    if (!sessionTitle.trim()) return alert("Pilih/isi sesi pelajaran.");
    addReflection({
      dateISO: new Date(dateISO).toISOString(),
      sessionTitle,
      rating,
      notes,
    });
    setNotes(""); setRating(3);
    alert("Refleksi tersimpan (demo).");
  }

  return (
    <div className="space-y-4">
      <section className="rounded-xl border bg-white dark:bg-zinc-900 dark:border-zinc-800 p-4">
        <h3 className="font-semibold mb-4">Refleksi Guru</h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <label className="block text-sm">Tanggal</label>
            <input type="date" className="w-full border rounded p-2 dark:bg-zinc-900"
              value={dateISO} onChange={(e)=>setDateISO(e.target.value)} />
          </div>
          <div className="space-y-2 md:col-span-2">
            <label className="block text-sm">Sesi Pembelajaran</label>
            <select className="w-full border rounded p-2 dark:bg-zinc-900"
              value={sessionTitle} onChange={(e)=>setSessionTitle(e.target.value)}>
              {docs.map((d, i)=>(
                <option key={i} value={d.topic}>
                  {new Date(d.dateISO).toLocaleDateString("id-ID")} • {d.topic}
                </option>
              ))}
              <option value="">(Ketik manual di catatan bila tidak ada)</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="block text-sm">Self-Rating</label>
            <select className="w-full border rounded p-2 dark:bg-zinc-900"
              value={rating} onChange={(e)=>setRating(parseInt(e.target.value))}>
              {[1,2,3,4,5].map(n=><option key={n} value={n}>{n}</option>)}
            </select>
          </div>
          <div className="space-y-2 md:col-span-2">
            <label className="block text-sm">Catatan</label>
            <textarea className="w-full border rounded p-2 dark:bg-zinc-900" rows={3}
              value={notes} onChange={(e)=>setNotes(e.target.value)}
              placeholder="Apa yang berjalan baik? Apa yang perlu diperbaiki?" />
          </div>
          <div className="md:col-span-3 text-right">
            <button onClick={submit} className="bg-blue-600 text-white px-4 py-2 rounded">
              💾 Simpan Refleksi
            </button>
          </div>
        </div>
      </section>

      <section className="rounded-xl border bg-white dark:bg-zinc-900 dark:border-zinc-800 p-4">
        <h3 className="font-semibold mb-3">Riwayat Refleksi</h3>
        <div className="space-y-3">
          {reflections.length === 0 && <div className="text-gray-500">Belum ada data.</div>}
          {reflections.map((r, i)=>(
            <div key={i} className="rounded-lg border dark:border-zinc-800 p-3">
              <div className="text-xs text-gray-500">
                {new Date(r.dateISO).toLocaleDateString("id-ID")} • Self-Rating: {r.rating}/5
              </div>
              <div className="font-medium">{r.sessionTitle || "(Tanpa judul sesi)"}</div>
              <div className="text-sm mt-1">{r.notes || "—"}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
