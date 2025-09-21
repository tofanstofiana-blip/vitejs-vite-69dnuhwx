import { Client, Account, Databases, Storage } from 'appwrite';

// --- Baca env dengan fallback ke dua gaya nama ---
const env = import.meta.env as any;

export const APPWRITE_ENDPOINT = (
  env.VITE_APPWRITE_ENDPOINT ||
  env.VITE_ENDPOINT ||
  ''
).trim();

export const APPWRITE_PROJECT = (
  env.VITE_APPWRITE_PROJECT ||
  env.VITE_APPWRITE_PROJECT_ID ||
  env.VITE_PROJECT_ID ||
  ''
).trim();

// DB & Collections
export const DB_ID = (env.VITE_DB_ID || env.VITE_APPWRITE_DB_ID || '').trim();

export const COLL_DOCS = (
  env.VITE_COLL_TEACH_DOCS_ID ||
  env.VITE_APPWRITE_COLL_DOCS ||
  ''
).trim();

export const COLL_REFS = (
  env.VITE_COLL_REFLECTIONS_ID ||
  env.VITE_APPWRITE_COLL_REFS ||
  ''
).trim();

export const COLL_RUBRIC_TEACHER = (
  env.VITE_COLL_RUBRIC_TEACHER_ID ||
  env.VITE_APPWRITE_COLL_RUBRIC_TEACHER ||
  ''
).trim();

export const COLL_RUBRIC_PRINCIPAL = (
  env.VITE_COLL_RUBRIC_PRINCIPAL_ID ||
  env.VITE_APPWRITE_COLL_RUBRIC_PRINCIPAL ||
  ''
).trim();

// Storage
export const BUCKET_EVIDENCE = (
  env.VITE_BUCKET_EVIDENCE_ID ||
  env.VITE_APPWRITE_BUCKET_EVIDENCE ||
  ''
).trim();

// OAuth (opsional – sudah ada default di kode AuthContext)
export const OAUTH_SUCCESS = (
  env.VITE_OAUTH_SUCCESS_URL || '/auth/callback'
).trim();
export const OAUTH_FAILURE = (
  env.VITE_OAUTH_FAILURE_URL || '/auth/callback'
).trim();

// --- Guard sederhana agar misconfig cepat ketahuan ---
function assertConfig() {
  const prob: string[] = [];
  if (!APPWRITE_ENDPOINT) prob.push('VITE_APPWRITE_ENDPOINT belum diisi.');
  if (!APPWRITE_PROJECT)
    prob.push(
      'Project ID (VITE_APPWRITE_PROJECT atau VITE_APPWRITE_PROJECT_ID) belum diisi.'
    );
  if (APPWRITE_ENDPOINT && !APPWRITE_ENDPOINT.includes('://'))
    prob.push('ENDPOINT tidak valid.');
  if (prob.length) {
    const msg = 'Konfigurasi Appwrite belum benar:\n- ' + prob.join('\n- ');
    console.error(msg);
    if (typeof window !== 'undefined') alert(msg);
  }
}
assertConfig();

// --- Inisialisasi client ---
const client = new Client();
if (APPWRITE_ENDPOINT) client.setEndpoint(APPWRITE_ENDPOINT);
if (APPWRITE_PROJECT) client.setProject(APPWRITE_PROJECT);

export const account = new Account(client);
export const db = new Databases(client);
export const storage = new Storage(client);

// Helper untuk cek bucket evidence terset
export const hasEvidenceBucket = () => BUCKET_EVIDENCE.length > 0;
