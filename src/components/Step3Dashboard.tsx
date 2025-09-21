'use client';
import { useApp } from '../context/AppContext';
import RubricForm from './RubricForm';
import StatsCharts from './StatsCharts';
import CalendarPicker from './CalendarPicker';
import { RUBRIC_GURU, RUBRIC_KEPSEK } from '../data/rubrics';

export default function Step3Dashboard() {
  const {
    role,
    level,
    profile,
    setProfile,
    metrics,
    incMetric,
    setStep,
    periodLabel,
    prevPeriod,
    nextPeriod,
    periodBaseISO,
    periodKey,
    setPeriodDate,
  } = useApp();

  // helper komponen kecil
  function TaskUpload({ label, accept }: { label: string; accept?: string }) {
    return (
      <div className="p-3 border rounded-lg">
        <div className="font-medium">{label}</div>
        <input
          type="file"
          accept={accept}
          onChange={() => incMetric('docs')}
          className="mt-2"
        />
      </div>
    );
  }

  function TaskTextarea({
    label,
    placeholder,
    buttonText = 'Simpan',
  }: {
    label: string;
    placeholder: string;
    buttonText?: string;
  }) {
    let value = '';
    return (
      <div className="p-3 border rounded-lg">
        <div className="font-medium">{label}</div>
        <textarea
          rows={3}
          className="mt-2 w-full border rounded p-2"
          placeholder={placeholder}
          onChange={(e) => (value = e.target.value)}
        />
        <div className="text-right mt-2">
          <button
            onClick={() => {
              if (!value.trim()) return alert('Isi dulu ya 🙂');
              incMetric('refleksi');
              alert('Tersimpan (demo)');
            }}
            className="border px-3 py-2 rounded"
          >
            {buttonText}
          </button>
        </div>
      </div>
    );
  }

  return (
    <main className="p-6 space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-gray-600">
            {role?.toUpperCase()} • {level?.toUpperCase()}
          </p>
        </div>
        <button onClick={() => setStep(2)} className="border px-4 py-2 rounded">
          Kembali ke Login
        </button>
      </header>

      {/* Profil */}
      <section className="border p-4 rounded-2xl">
        <h2 className="font-semibold">Profil Pengguna</h2>
        <div className="grid sm:grid-cols-3 gap-3 mt-2">
          <input
            className="border p-2 rounded"
            placeholder="Nama"
            value={profile.name}
            onChange={(e) => setProfile({ ...profile, name: e.target.value })}
          />
          <input
            className="border p-2 rounded"
            placeholder="NIP/NUPTK"
            value={profile.nip}
            onChange={(e) => setProfile({ ...profile, nip: e.target.value })}
          />
          <input
            className="border p-2 rounded"
            placeholder="Sekolah"
            value={profile.school}
            onChange={(e) => setProfile({ ...profile, school: e.target.value })}
          />
        </div>
      </section>

      {/* Periode: Kalender + tombol prev/next */}
      <section className="space-y-3">
        <div className="border p-4 rounded-2xl flex items-center justify-between gap-3">
          <div>
            <h2 className="font-semibold">Periode Aktif</h2>
            <p className="text-gray-600">{periodLabel}</p>
          </div>
          <div className="flex gap-2">
            <button onClick={prevPeriod} className="border px-3 py-2 rounded">
              ← Sebelumnya
            </button>
            <button onClick={nextPeriod} className="border px-3 py-2 rounded">
              Berikutnya →
            </button>
          </div>
        </div>

        <CalendarPicker
          role={role}
          selectedDate={new Date(periodBaseISO)}
          periodKey={periodKey}
          onSelect={(d) => setPeriodDate(d)}
        />
      </section>

      {/* === Tugas Sesuai Peran === */}
      <section className="border p-4 rounded-2xl space-y-4">
        <h2 className="font-semibold">Tugas</h2>

        {/* === GURU: tanpa rubrik evaluasi; pengisian via kalender (mingguan) === */}
        {role === 'guru' && (
          <>
            <TaskUpload label="Unggah RPP (PDF/DOC)" accept=".pdf,.doc,.docx" />
            <TaskUpload
              label="Unggah Bukti Pembelajaran (Foto)"
              accept="image/*"
            />
            <TaskTextarea
              label="Refleksi (Mingguan)"
              placeholder="Apa yang berjalan baik? Apa yang perlu diperbaiki?"
            />
          </>
        )}

        {/* === KEPALA SEKOLAH: menilai GURU; pengisian via kalender (bulanan) === */}
        {role === 'kepsek' && (
          <>
            <TaskTextarea
              label="Catatan Supervisi (Bulanan)"
              placeholder="Umpan balik & rencana tindak lanjut..."
              buttonText="Simpan Catatan"
            />
            <TaskUpload
              label="Unggah Berita Acara Supervisi"
              accept=".pdf,.doc,.docx"
            />

            <div className="border rounded-2xl p-4">
              <h3 className="font-semibold mb-2">
                Rubrik Evaluasi Guru (diisi Kepala Sekolah)
              </h3>
              <RubricForm spec={RUBRIC_GURU} />
            </div>
          </>
        )}

        {/* === PENGAWAS: menilai KEPALA SEKOLAH; pengisian via kalender (semester) === */}
        {role === 'pengawas' && (
          <>
            <TaskUpload
              label="Unggah Rekap Agregasi Sekolah (CSV)"
              accept=".csv"
            />
            <TaskTextarea
              label="Catatan Tindak Lanjut (Semester)"
              placeholder="Rencana pembinaan lintas sekolah..."
              buttonText="Simpan Catatan"
            />

            <div className="border rounded-2xl p-4">
              <h3 className="font-semibold mb-2">
                Rubrik Evaluasi Kepala Sekolah (diisi Pengawas)
              </h3>
              <RubricForm spec={RUBRIC_KEPSEK} />
            </div>
          </>
        )}
      </section>

      {/* Ringkasan angka */}
      <section className="border p-4 rounded-2xl grid sm:grid-cols-3 gap-4">
        <div className="p-3 border rounded-lg">
          <div className="text-gray-600">Dokumen Terunggah</div>
          <div className="text-2xl font-bold">{metrics.docs}</div>
        </div>
        <div className="p-3 border rounded-lg">
          <div className="text-gray-600">Rubrik Terisi</div>
          <div className="text-2xl font-bold">{metrics.rubrik}</div>
        </div>
        <div className="p-3 border rounded-lg">
          <div className="text-gray-600">Refleksi/Catatan</div>
          <div className="text-2xl font-bold">{metrics.refleksi}</div>
        </div>
      </section>

      {/* Grafik periode aktif */}
      <StatsCharts
        docs={metrics.docs}
        rubrik={metrics.rubrik}
        refleksi={metrics.refleksi}
        title="Grafik Aktivitas (Periode Aktif)"
      />

      <button
        onClick={() => setStep(4)}
        className="bg-black text-white px-4 py-2 rounded"
      >
        Lanjut ke Unduh PDF
      </button>
    </main>
  );
}
