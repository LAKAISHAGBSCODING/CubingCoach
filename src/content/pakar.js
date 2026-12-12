// Data kepakaran dari wawancara 4 pakar speedcubing melalui WhatsApp.
// Dipakai oleh halaman Cara Kerja (bagian Sumber Kepakaran, Cara Mengolah Jawaban Pakar,
// serta kutipan perbedaan persepsi pada bagian Mengapa Logika Fuzzy).

export const METODE_WAWANCARA =
  "Wawancara dilakukan secara tertulis melalui chat WhatsApp pada 13–20 November 2026 menggunakan daftar pertanyaan terstruktur yang sama.";

export const PROFIL_PAKAR = [
  {
    nama: "M. Faris Adrian",
    tanggal: "13 November 2026",
    media: "WhatsApp",
    pengalaman: "4 tahun · rata-rata 6–7 detik",
    pencapaian: "Beberapa kali juara kompetisi rubik online.",
  },
  {
    nama: "Ida Putu Sucita Danuartha",
    tanggal: "13 November 2026",
    media: "WhatsApp",
    pengalaman: "8 tahun · rata-rata 9–10 detik",
    pencapaian:
      "Organizer 1 kompetisi WCA, Runner Up Megaminx Indonesian Championship 2022, pernah NR2 single & average Megaminx.",
  },
  {
    nama: "Kenneth Immanuel Nursalim",
    tanggal: "16 November 2026",
    media: "WhatsApp",
    pengalaman: "6 tahun · rata-rata 7–8 detik",
    pencapaian:
      "Panitia di 30 kompetisi WCA, Sekretaris Nusantara Speedcubing Association, juara 3 kategori 3x3, peringkat 10 nasional (3x3 single).",
  },
  {
    nama: "William Arthur Wiranda",
    tanggal: "20 November 2026",
    media: "WhatsApp",
    pengalaman: "3 tahun · rata-rata sub-7 detik (6,5+)",
    pencapaian:
      "20+ medali kompetisi resmi WCA (4 emas, 7 perak, 6 perunggu), Juara 3 Nasional 3x3 Indonesian Championship 2025 & 2026, peringkat 4 Indonesia 3x3 average.",
  },
];

export const REKAP_JAWABAN_PAKAR = [
  {
    pertanyaan: "TPS (putaran/detik)",
    jawaban: {
      faris: "lambat 1–4 · sedang 5–7 · cepat 8+",
      william: "lambat < 5 · sedang 5–6 · cepat > 7/8",
      kenneth: "lambat < 4 · sedang 4–9 · cepat 9+",
      ida: "lambat < 3 · sedang 3–5 · cepat > 5",
    },
  },
  {
    pertanyaan: "Jumlah gerakan",
    jawaban: {
      faris: "efisien ≤ 55 · normal 55–65 · boros 70+",
      william: "efisien < 50 · normal 50–55 · boros 60+",
      kenneth: "efisien 45–55 · sisanya boros",
      ida: "efisien < 55 · normal 55–65 · boros > 65",
    },
  },
  {
    pertanyaan: "Rasio jeda (%)",
    jawaban: {
      faris: "sedikit ≤ 10% · sedang 20–30% · banyak 40–50%+",
      william: "banyak > 40% (sedikit/sedang tidak dijawab)",
      kenneth: "Contoh: solve 8 dtk, jeda 1,5 dtk = 18,75%",
      ida: "sedikit < 15% · sedang 15–40% · banyak > 40%",
    },
  },
  {
    pertanyaan: "5a. Faktor paling menentukan",
    jawaban: {
      faris:
        "Lookahead (jeda). Di bawah 8 dtk, TPS makin penting. Gerakan dan rotasi juga berpengaruh.",
      william: "Waktu berhenti (jeda), karena memperlambat waktu dan menghambat putaran cepat.",
      kenneth: "Jumlah gerakan, karena putaran cepat sia-sia jika solusinya terlalu panjang.",
      ida: "Lookahead (jeda). Jika waktu berhenti di bawah 10–15% sudah pasti jago.",
    },
  },
  {
    pertanyaan: "5b. Penilaian pemain TPS 3, 70 gerakan, jeda 30%",
    jawaban: {
      faris: "Pemain mahir akan menilai lambat, masih sangat banyak yang perlu diperbaiki.",
      william: "Bisa beda, tiap orang punya patokan dan standarnya masing-masing.",
      kenneth: "Beginner (15–60 dtk). Intermediate 8–15 dtk, advanced < 8 dtk.",
      ida: "Bisa beda, cuber membandingkan dengan hasil solve-nya sendiri (misal avg 30 dtk vs avg 10 dtk).",
    },
  },
];

export const KUTIPAN_SAMAR = [
  {
    pakar: "William Arthur Wiranda",
    konteks: "Soal 5b",
    kutipan: "Bisa beda, karena tiap orang punya patokan dan standarnya masing-masing.",
  },
  {
    pakar: "Ida Putu Sucita Danuartha",
    konteks: "Soal 5b",
    kutipan:
      "Pendapat orang bisa beda-beda karena tiap cuber biasanya membandingkan dari hasil solve-nya sendiri—cuber rata-rata 30 detik akan menganggap solver 20 detik mahir, berbeda dengan cuber rata-rata 10 detik.",
  },
];

export const LANGKAH_OLAH_PAKAR = [
  {
    judul: "Tentukan batas tiap pakar",
    deskripsi:
      "Batas adalah titik pergantian kategori. Jika ada celah di antara dua rentang (misalnya lambat 1–4 lalu sedang 5–7), batasnya diambil di tengah celah, yaitu 4,5.",
  },
  {
    judul: "Rata-ratakan batas dari semua pakar yang menjawab, lalu bulatkan",
    deskripsi:
      "Titik rata-rata ini menjadi titik silang dua himpunan yang bertetangga (derajat keanggotaan μ = 0,5).",
  },
  {
    judul: "Buat area peralihan di kiri dan kanan titik silang",
    deskripsi:
      "Lebarnya ditentukan kelompok: ±1 untuk TPS, ±2 untuk gerakan, dan ±5% untuk jeda. Area ini mewakili perbedaan persepsi antar pakar.",
  },
];

export const TABEL_OLAH_PAKAR = [
  {
    variabel: "TPS (semesta 0–12)",
    baris: [
      { batas: "lambat → sedang", faris: "4,5", william: "5", kenneth: "4", ida: "3", rata: "4,125", dipakai: "4" },
      { batas: "sedang → cepat", faris: "7,5", william: "7", kenneth: "9", ida: "5", rata: "7,125", dipakai: "7" },
    ],
    catatan:
      'Jawaban William "di atas 7/8" diambil 7. Semesta TPS diperlebar menjadi 0–12 karena ada pakar yang menyebut cepat 9+.',
  },
  {
    variabel: "Jumlah Gerakan (semesta 30–150)",
    baris: [
      { batas: "efisien → normal", faris: "55", william: "50", kenneth: "55", ida: "55", rata: "53,75", dipakai: "54" },
      { batas: "normal → boros", faris: "67,5", william: "57,5", kenneth: "55", ida: "65", rata: "61,25", dipakai: "61" },
    ],
    catatan:
      "Kenneth tidak memakai kategori normal (efisien 45–55, sisanya boros), jadi kedua batasnya dicatat 55. Semesta gerakan diubah menjadi 30–150.",
  },
  {
    variabel: "Rasio Jeda (semesta 0–100%)",
    baris: [
      { batas: "sedikit → sedang", faris: "15", william: "–", kenneth: "–", ida: "15", rata: "15", dipakai: "15%" },
      { batas: "sedang → banyak", faris: "35", william: "40", kenneth: "–", ida: "40", rata: "38,33", dipakai: "38%" },
    ],
    catatan:
      'Kenneth hanya memberi contoh perhitungan tanpa batas kategori, jadi tidak dipakai untuk jeda. William hanya menjawab batas "banyak".',
  },
];
