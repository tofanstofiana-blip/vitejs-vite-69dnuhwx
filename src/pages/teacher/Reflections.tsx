import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { addReflection, listReflections } from '../../lib/db';
import { periodKey, periodLabel } from '../../lib/period';

export default function TeacherReflections() {
  const { user, role, level } = useAuth();
  const [rows, setRows] = useState<any[]>([]);
  const [dateISO, setDateISO] = useState(new Date().toISOString().slice(0, 10));
  const [sessionTitle, setSessionTitle] = useState('');
  const [rating, setRating] = useState(3);
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);

  async function refresh() {
    if (!user) return;
    try {
      const res = await listReflections(user.$id);
      setRows(res.documents);
    } catch (e: any) {
      console.error(e);
      alert('Gagal memuat refleksi: ' + (e?.message || 'unknown'));
    }
  }
  useEffect(() => {
    refresh();
  }, [user]);

  async function submit() {
    if (!user) return;
    setSaving(true);
    try {
      const d = new Date(dateISO);
      const pk = periodKey(role || 'guru', d);
      const pl = periodLabel(role || 'guru', d);

      await addReflection(
        {
          userId: user.$id,
          role: 'guru',
          level: level!,
          dateISO: d.toISOString(),
          sessionTitle,
          rating,
          notes,
          periodKey: pk,
          periodLabel: pl,
        },
        user.$id
      );

      setNotes('');
      setRating(3);
      setSessionTitle('');
      await refresh();
      alert('✅ Refleksi tersimpan.');
    } catch (e: any) {
      console.error(e);
      alert('❌ Gagal menyimpan refleksi: ' + (e?.message || 'unknown'));
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-4">
      <section className="rounded-xl border bg-white p-4">
        <h3 className="font-semibold mb-4">Refleksi Guru</h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="space-y-1">
            <label className="text-sm">Tanggal</label>
            <input
              type="date"
              className="w-full border rounded p-2"
              value={dateISO}
              onChange={(e) => setDateISO(e.target.value)}
            />
          </div>
          <div className="md:col-span-2 space-y-1">
            <label className="text-sm">Sesi Pembelajaran</label>
            <input
              className="w-full border rounded p-2"
              value={sessionTitle}
              onChange={(e) => setSessionTitle(e.target.value)}
              placeholder="Eksposisi: tesis & argumen"
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm">Self-Rating</label>
            <select
              className="w-full border rounded p-2"
              value={rating}
              onChange={(e) => setRating(parseInt(e.target.value))}
            >
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>
          <div className="md:col-span-2 space-y-1">
            <label className="text-sm">Catatan</label>
            <textarea
              className="w-full border rounded p-2"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>
          <div className="md:col-span-3 text-right">
            <button
              disabled={saving}
              onClick={submit}
              className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-60"
            >
              💾 {saving ? 'Menyimpan...' : 'Simpan Refleksi'}
            </button>
          </div>
        </div>
      </section>

      <section className="rounded-xl border bg-white p-4">
        <h3 className="font-semibold mb-3">Riwayat Refleksi</h3>
        <div className="space-y-3">
          {rows.length === 0 && (
            <div className="text-gray-500">Belum ada data.</div>
          )}
          {rows.map((r: any) => (
            <div key={r.$id} className="rounded-lg border p-3">
              <div className="text-xs text-gray-500">
                {new Date(r.dateISO).toLocaleDateString('id-ID')} • Self-Rating:{' '}
                {r.rating}/5
              </div>
              <div className="font-medium">
                {r.sessionTitle || '(Tanpa judul)'}
              </div>
              <div className="text-sm mt-1">{r.notes || '—'}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
