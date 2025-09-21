export type RubricItem = { id: string; text: string };
export type RubricCategory = {
  id: string;
  name: string;
  weight: number;
  items: RubricItem[];
};
export type RubricSpec = {
  title: string;
  scale: number[];
  categories: RubricCategory[];
};

// Skala 1–5
const SCALE = [1, 2, 3, 4, 5];

// Rubrik Evaluasi Guru — diisi KEPSEK
export const RUBRIC_GURU: RubricSpec = {
  title: 'Rubrik Evaluasi Guru (Perencanaan–Pelaksanaan–Penilaian)',
  scale: SCALE,
  categories: [
    {
      id: 'plan',
      name: 'Perencanaan (30%)',
      weight: 0.3,
      items: [
        { id: 'plan1', text: 'Tujuan sesuai CP/TP & karakteristik murid' },
        { id: 'plan2', text: 'Asesmen selaras tujuan (formatif/sumatif)' },
        { id: 'plan3', text: 'Rangkaian aktivitas logis' },
        { id: 'plan4', text: 'Diferensiasi kebutuhan khusus' },
        { id: 'plan5', text: 'Media/sumber ajar mendukung literasi-numerasi' },
      ],
    },
    {
      id: 'do',
      name: 'Pelaksanaan (45%)',
      weight: 0.45,
      items: [
        { id: 'do1', text: 'Pembukaan & motivasi yang kuat' },
        { id: 'do2', text: 'Strategi berpusat pada murid; partisipasi aktif' },
        { id: 'do3', text: 'Pengelolaan kelas aman, inklusif, tertib' },
        {
          id: 'do4',
          text: 'Asesmen formatif & umpan balik selama pembelajaran',
        },
        { id: 'do5', text: 'Pemanfaatan TIK yang relevan' },
      ],
    },
    {
      id: 'assess',
      name: 'Penilaian & Tindak Lanjut (25%)',
      weight: 0.25,
      items: [
        { id: 'as1', text: 'Instrumen sahih & adil' },
        { id: 'as2', text: 'Dokumentasi/portfolio rapi' },
        { id: 'as3', text: 'Pemanfaatan hasil (remedi, pengayaan, refleksi)' },
      ],
    },
  ],
};

// Rubrik Evaluasi Kepala Sekolah — diisi PENGAWAS
export const RUBRIC_KEPSEK: RubricSpec = {
  title:
    'Rubrik Evaluasi Kepala Sekolah (Manajerial–Kepemimpinan–Kewirausahaan)',
  scale: SCALE,
  categories: [
    {
      id: 'man',
      name: 'Manajerial (40%)',
      weight: 0.4,
      items: [
        { id: 'm1', text: 'Perencanaan & monitoring program' },
        { id: 'm2', text: 'Pengelolaan sarpras & anggaran' },
        { id: 'm3', text: 'Mutu layanan & budaya mutu' },
      ],
    },
    {
      id: 'lead',
      name: 'Kepemimpinan (40%)',
      weight: 0.4,
      items: [
        { id: 'l1', text: 'Supervisi akademik & pembinaan guru' },
        { id: 'l2', text: 'Komunikasi & kolaborasi' },
        { id: 'l3', text: 'Pengambilan keputusan berbasis data' },
      ],
    },
    {
      id: 'entre',
      name: 'Kewirausahaan (20%)',
      weight: 0.2,
      items: [
        { id: 'e1', text: 'Inovasi program sekolah' },
        { id: 'e2', text: 'Kemitraan & sumber daya' },
      ],
    },
  ],
};
