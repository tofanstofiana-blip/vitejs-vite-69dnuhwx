import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { addTeachDoc, listTeachDocs, uploadEvidence } from '../../lib/db';
import { periodKey, periodLabel } from '../../lib/period';
import { hasEvidenceBucket } from '../../lib/appwrite';

export default function TeacherDocs() {
  const { user, role, level } = useAuth();
  const [rows, setRows] = useState<any[]>([]);
  const [dateISO, setDateISO] = useState(new Date().toISOString().slice(0, 10));
  const [kelas, setKelas] = useState('7A');
  const [topic, setTopic] = useState('');
  const [goals, setGoals] = useState('');
  const [materials, setMaterials] = useState('');
  const [hasDocs, setHasDocs] = useState(false);
  const [files, setFiles] = useState<FileList | null>(null);
  const [saving, setSaving] = useState(false);

  async function refresh() {
    if (!user) return;
    try {
      const res = await listTeachDocs(user.$id);
      setRows(res.documents);
    } catch (e: any) {
      console.error(e);
      alert('Gagal memuat dokumentasi: ' + (e?.message || 'unknown'));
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

      let fileIds: string[] = [];
      if (files && files.length) {
        if (!hasEvidenceBucket()) {
          alert(
            '⚠️ Bucket evidence belum diset. Upload dilewati, data lain tetap disimpan.'
          );
        } else {
          for (const f of Array.from(files)) {
            try {
              fileIds.push(await uploadEvidence(f));
            } catch (err: any) {
              // Jika salah ID bucket → beri informasi jelas tapi lanjutkan simpan doc
              alert(
                'Gagal mengunggah salah satu file: ' +
                  (err?.message || 'unknown') +
                  '\nData lain tetap akan disimpan.'
              );
            }
          }
        }
      }

      await addTeachDoc(
        {
          userId: user.$id,
          role: role!,
          level: level!,
          dateISO: d.toISOString(),
          // catatan: field di Appwrite bernama "classname" (lowercase)
          classname: kelas,
          topic,
          goals,
          materials,
          hasDocs,
          fileIds: fileIds.length ? fileIds : undefined,
          periodKey: pk,
          periodLabel: pl,
        } as any,
        user.$id
      );

      setTopic('');
      setGoals('');
      setMaterials('');
      setHasDocs(false);
      setFiles(null);
      await refresh();
      alert('✅ Dokumentasi tersimpan.');
    } catch (e: any) {
      console.error(e);
      alert('❌ Gagal menyimpan dokumentasi: ' + (e?.message || 'unknown'));
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-4">
      <section className="rounded-xl border bg-white p-4">
        <h3 className="font-semibold mb-4">Dokumentasi Mengajar</h3>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm">Tanggal</label>
            <input
              type="date"
              className="w-full border rounded p-2"
              value={dateISO}
              onChange={(e) => setDateISO(e.target.value)}
            />
          </div>

          <div className="space-y-1">
            <label className="text-sm">Kelas</label>
            <input
              className="w-full border rounded p-2"
              value={kelas}
              onChange={(e) => setKelas(e.target.value)}
            />
          </div>

          <div className="md:col-span-2 space-y-1">
            <label className="text-sm">Topik</label>
            <input
              className="w-full border rounded p-2"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="Menulis Teks Eksposisi"
            />
          </div>

          <div className="md:col-span-2 space-y-1">
            <label className="text-sm">Tujuan</label>
            <textarea
              className="w-full border rounded p-2"
              rows={2}
              value={goals}
              onChange={(e) => setGoals(e.target.value)}
            />
          </div>

          <div className="md:col-span-2 space-y-1">
            <label className="text-sm">Materi/Media</label>
            <textarea
              className="w-full border rounded p-2"
              rows={2}
              value={materials}
              onChange={(e) => setMaterials(e.target.value)}
            />
          </div>

          <label className="inline-flex items-center gap-2 md:col-span-2">
            <input
              type="checkbox"
              checked={hasDocs}
              onChange={(e) => setHasDocs(e.target.checked)}
            />
            <span>Dokumen (RPP/Bukti) tersedia</span>
          </label>

          <div className="md:col-span-2 space-y-1">
            <label className="text-sm">Unggah Bukti (opsional)</label>
            {!hasEvidenceBucket() && (
              <div className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded p-2 mb-1">
                Upload sementara <b>nonaktif</b> karena{' '}
                <code>VITE_BUCKET_EVIDENCE_ID</code> belum diset / bucket belum
                dibuat.
              </div>
            )}
            <input
              type="file"
              multiple
              onChange={(e) => setFiles(e.target.files)}
            />
          </div>

          <div className="md:col-span-2 text-right">
            <button
              disabled={saving}
              onClick={submit}
              className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-60"
            >
              💾 {saving ? 'Menyimpan...' : 'Simpan Dokumentasi'}
            </button>
          </div>
        </div>
      </section>

      <section className="rounded-xl border bg-white p-4">
        <h3 className="font-semibold mb-3">Riwayat Dokumentasi</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left border-b">
                <th className="py-2">Tanggal</th>
                <th>Kelas</th>
                <th>Topik</th>
                <th>Tujuan</th>
                <th>Dokumen</th>
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-6 text-center text-gray-500">
                    Belum ada data.
                  </td>
                </tr>
              )}
              {rows.map((d: any) => (
                <tr key={d.$id} className="border-b last:border-b-0">
                  <td className="py-2">
                    {new Date(d.dateISO).toLocaleDateString('id-ID')}
                  </td>
                  <td>{d.className ?? d.classname}</td>
                  <td>{d.topic}</td>
                  <td>{d.goals}</td>
                  <td>{d.hasDocs ? 'Ya' : 'Tidak'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
