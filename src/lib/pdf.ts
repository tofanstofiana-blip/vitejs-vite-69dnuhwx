import { listTeachDocs, listReflections } from "./db";

/**
 * Membuka tab baru berisi HTML ringkas lalu memanggil print (PDF).
 * Role: Guru — mengarsipkan Dokumentasi & Refleksi milik user saat ini.
 */
export async function exportTeacherArchive(userId: string, teacherName?: string) {
  const [docs, refl] = await Promise.all([
    listTeachDocs(userId),
    listReflections(userId),
  ]);

  const dRows = docs.documents;
  const rRows = refl.documents;

  const html = `
<!doctype html>
<html>
<head>
  <meta charset="utf-8">
  <title>Arsip Guru</title>
  <style>
    body{font-family:system-ui,-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;margin:24px;color:#111;}
    h1{margin:0 0 8px 0;font-size:20px}
    h2{margin:24px 0 8px 0;font-size:16px;border-bottom:1px solid #e5e5e5;padding-bottom:4px}
    table{width:100%;border-collapse:collapse;margin-top:8px}
    th,td{font-size:12px;border:1px solid #e5e5e5;padding:6px;text-align:left;vertical-align:top}
    .muted{color:#666;font-size:12px}
  </style>
</head>
<body>
  <h1>Arsip Aktivitas Guru ${teacherName ? "• " + teacherName : ""}</h1>
  <div class="muted">${new Date().toLocaleString("id-ID")}</div>

  <h2>Dokumentasi Mengajar</h2>
  <table>
    <thead><tr><th>Tanggal</th><th>Kelas</th><th>Topik</th><th>Tujuan</th><th>Materi/Media</th><th>Dokumen</th></tr></thead>
    <tbody>
      ${dRows.map((d:any)=>`
        <tr>
          <td>${new Date(d.dateISO).toLocaleDateString("id-ID")}</td>
          <td>${d.className ?? d.classname ?? "-"}</td>
          <td>${d.topic || "-"}</td>
          <td>${d.goals || "-"}</td>
          <td>${d.materials || "-"}</td>
          <td>${d.hasDocs ? "Ya" : "Tidak"}</td>
        </tr>`).join("")}
    </tbody>
  </table>

  <h2>Refleksi & Umpan Balik</h2>
  <table>
    <thead><tr><th>Tanggal</th><th>Sesi</th><th>Self-Rating</th><th>Catatan</th></tr></thead>
    <tbody>
      ${rRows.map((r:any)=>`
        <tr>
          <td>${new Date(r.dateISO).toLocaleDateString("id-ID")}</td>
          <td>${r.sessionTitle || "-"}</td>
          <td>${r.rating ?? "-"}/5</td>
          <td>${r.notes || "-"}</td>
        </tr>`).join("")}
    </tbody>
  </table>

  <script>window.print()</script>
</body>
</html>`;

  const w = window.open("", "_blank");
  if (!w) return alert("Popup diblokir. Izinkan popup untuk mengunduh PDF.");
  w.document.write(html);
  w.document.close();
}
