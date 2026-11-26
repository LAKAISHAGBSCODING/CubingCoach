export const PAKAR = [
  {
    nama: "M. Faris Adrian", pengalaman: "4 tahun · rata-rata 6–7 detik",
    pencapaian: "Beberapa kali juara kompetisi Rubik online.",
    tps: "Lambat 1–4, sedang 5–7, cepat 8+", gerakan: "Efisien ≤55, normal 55–65, boros 70+",
    jeda: "Sedikit ≤10%, sedang 20–30%, banyak 40–50%+", faktor: "Jeda (lookahead)",
  },
  {
    nama: "William Arthur Wiranda", pengalaman: "3 tahun · rata-rata di bawah 7 detik",
    pencapaian: "Lebih dari 20 medali kompetisi resmi. Juara 3 Nasional 3×3 pada Indonesian Championship 2025 dan 2026.",
    tps: "Lambat <5, sedang 5–6, cepat di atas 7/8", gerakan: "Efisien <50, normal 50–55, boros 60+",
    jeda: "Banyak >40%", faktor: "Jeda",
    penilaian: "Penilaian bisa berbeda karena tiap pemain punya standar sendiri.",
  },
  {
    nama: "Kenneth Emanuel", pengalaman: "6 tahun · rata-rata 7–8 detik",
    pencapaian: "Panitia 30 kompetisi WCA dan Sekretaris Nusantara Speedcubing Association.",
    tps: "Lambat <4, sedang 4–9, cepat 9+", gerakan: "Efisien 45–55, sisanya boros",
    jeda: "Contoh 1,5 detik dari 8 detik = 18,75%", faktor: "Jumlah gerakan",
  },
  {
    nama: "Ida Putu Sucita Danuarha", pengalaman: "8 tahun · rata-rata 9–10 detik",
    pencapaian: "Penyelenggara satu kompetisi WCA dan runner-up Megaminx Indonesian Championship 2022.",
    tps: "Lambat <3, sedang 3–5, cepat >5", gerakan: "Efisien <55, normal 55–65, boros >65",
    jeda: "Sedikit <15%, sedang 15–40%, banyak >40%", faktor: "Jeda (lookahead)",
    penilaian: "Pemain bisa menilai berbeda karena membandingkan dengan hasil solve sendiri.",
  },
];

// Kolom mengikuti urutan PAKAR, disusul rata-rata dan batas yang dipakai.
export const BATAS_PAKAR = [
  ["TPS · lambat → sedang", "4,5", "5", "4", "3", "4,125", "4"],
  ["TPS · sedang → cepat", "7,5", "7", "9", "5", "7,125", "7"],
  ["Gerakan · efisien → normal", "55", "50", "55", "55", "53,75", "54"],
  ["Gerakan · normal → boros", "67,5", "57,5", "55", "65", "61,25", "61"],
  ["Jeda · sedikit → sedang (%)", "15", "—", "—", "15", "15", "15"],
  ["Jeda · sedang → banyak (%)", "35", "40", "—", "40", "38,33", "38"],
];

export const CONTOH_MANUAL = { tps: 4, gerakan: 58, jeda: 15, waktu: 14.5, sumber: "contoh" };
