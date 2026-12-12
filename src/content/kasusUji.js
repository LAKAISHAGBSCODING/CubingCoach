// Skor acuan dari perhitungan centroid dengan interval 0,5.
// A dan B dirinci secara manual pada halaman Cara Kerja.
export const KASUS_UJI = [
  { nama: "Kasus wawancara", tps: 3, gerakan: 70, jeda: 30, skor: 17.85, kategori: "pemula", aturan: [2] },
  { nama: "TPS rendah dan banyak jeda", tps: 2, gerakan: 110, jeda: 55, skor: 17.85, kategori: "pemula", aturan: [1] },
  { nama: "Transisi TPS dan jeda", tps: 4, gerakan: 58, jeda: 15, skor: 34.93, kategori: "pemula", aturan: [5, 6, 14, 15] },
  { nama: "Kondisi normal", tps: 5.5, gerakan: 57, jeda: 25, skor: 50.00, kategori: "menengah", aturan: [14] },
  { nama: "Transisi TPS menuju cepat", tps: 7, gerakan: 50, jeda: 8, skor: 80.02, kategori: "mahir", aturan: [18, 27] },
  { nama: "Transisi ketiga input", tps: 7, gerakan: 54, jeda: 15, skor: 65.07, kategori: "mahir", aturan: [14, 15, 17, 18, 23, 24, 26, 27], manual: "B" },
  { nama: "Ekstrem bawah performa", tps: 0, gerakan: 150, jeda: 100, skor: 17.85, kategori: "pemula", aturan: [1] },
  { nama: "Ekstrem atas performa", tps: 12, gerakan: 30, jeda: 0, skor: 82.15, kategori: "mahir", aturan: [27] },
  { nama: "TPS cepat dengan jeda sedang", tps: 8, gerakan: 58, jeda: 25, skor: 50.00, kategori: "menengah", aturan: [23] },
  { nama: "Transisi TPS, gerakan boros, dan jeda banyak", tps: 7, gerakan: 61, jeda: 38, skor: 34.93, kategori: "pemula", aturan: [10, 11, 13, 14, 19, 20, 22, 23], manual: "A" },
];
