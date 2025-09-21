import { useState } from 'react';
import RubricForm from '../../components/RubricForm';
import { RUBRIC_GURU } from '../../data/rubrics';
import { useAuth } from '../../context/AuthContext';
import { addRubricTeacher } from '../../lib/db';
import { periodKey, periodLabel } from '../../lib/period';

export default function EvaluateTeacher() {
  const { user, level } = useAuth();
  const [dateISO, setDateISO] = useState(new Date().toISOString().slice(0, 10));
  const [teacherName, setTeacherName] = useState('');

  async function handleSave(scores: Record<string, number>, avg: number) {
    if (!user || !teacherName) return alert('Isi nama guru terlebih dulu.');
    const d = new Date(dateISO);
    await addRubricTeacher({
      evaluatorId: user.$id,
      teacherName,
      level: level || 'sd',
      dateISO: d.toISOString(),
      periodKey: periodKey('kepsek', d),
      periodLabel: periodLabel('kepsek', d),
      scores,
      avg,
      notes: '',
    });
    alert('Rubrik tersimpan.');
  }

  return (
    <div className="space-y-4">
      <section className="rounded-xl border bg-white p-4">
        <h3 className="font-semibold mb-3">
          Rubrik Evaluasi Guru (diisi Kepala Sekolah)
        </h3>

        <div className="grid md:grid-cols-3 gap-3 mb-4">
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
            <label className="text-sm">Nama Guru yang Dinilai</label>
            <input
              className="w-full border rounded p-2"
              placeholder="Mis: Siti Aminah"
              value={teacherName}
              onChange={(e) => setTeacherName(e.target.value)}
            />
          </div>
        </div>

        <RubricForm
          spec={RUBRIC_GURU}
          onSubmit={handleSave}
          submitText="💾 Simpan Evaluasi"
        />
      </section>
    </div>
  );
}
