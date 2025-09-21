# EDUCORE React Prototype (Vite + TypeScript)

Multi-step UI: Pilih Otoritas → Login → Dashboard → Unduh PDF → Logout.

## Jalankan di lokal
npm install
npm run dev

## Pakai di Stackblitz
- Buat project React + TypeScript, lalu upload ZIP ini atau drag-drop isi folder.
- Install dependencies jika diminta.

## Integrasi Appwrite
- Tambah file `src/lib/appwrite.ts` dan gunakan SDK untuk auth, db, storage.
- Ganti `Step2Login` dari mock ke `account.createEmailPasswordSession`.
