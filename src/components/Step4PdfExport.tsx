'use client';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { useApp } from '../context/AppContext';

export default function Step4PdfExport() {
  const { profile, role, level, metrics, periodLabel, setStep } = useApp();

  async function downloadPdf() {
    const el = document.getElementById('pdfArea')!;
    const canvas = await html2canvas(el, { scale: 2 });
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pageWidth = pdf.internal.pageSize.getWidth();
    const imgWidth = pageWidth - 20;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    pdf.addImage(
      canvas.toDataURL('image/png'),
      'PNG',
      10,
      10,
      imgWidth,
      Math.min(imgHeight, 277)
    );
    pdf.save('EDUCORE-Arsip.pdf');
  }

  return (
    <main className="p-6 space-y-4 max-w-3xl mx-auto">
      <div id="pdfArea" className="border p-4 rounded-xl">
        <h1 className="text-xl font-bold">Ringkasan Aktivitas</h1>
        <p>
          Periode: <strong>{periodLabel}</strong>
        </p>
        <p>Nama: {profile.name || '—'}</p>
        <p>NIP/NUPTK: {profile.nip || '—'}</p>
        <p>Sekolah: {profile.school || '—'}</p>
        <p>
          Peran: {role.toUpperCase()} • {level.toUpperCase()}
        </p>
        <p>
          Dokumen: {metrics.docs} | Rubrik: {metrics.rubrik} | Refleksi/Catatan:{' '}
          {metrics.refleksi}
        </p>
      </div>

      <div className="flex gap-2">
        <button
          onClick={downloadPdf}
          className="bg-black text-white px-4 py-2 rounded"
        >
          Unduh PDF
        </button>
        <button onClick={() => setStep(5)} className="border px-4 py-2 rounded">
          Lanjut Logout
        </button>
      </div>
    </main>
  );
}
