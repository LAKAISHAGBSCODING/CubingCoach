import { describe, it, expect } from "vitest";
import { KASUS_UJI } from "../src/content/kasusUji.js";
import { infer } from "../src/fuzzy/mamdani.js";
import { RULES, VARIABEL_INPUT, PEMETAAN_POIN } from "../src/fuzzy/config.js";

describe("rekomendasi", () => {
  it("mengikuti tabel aturan rekomendasi", () => {
    expect(infer({ tps: 1.2, gerakan: 120, jeda: 60 }).rekomendasi).toEqual([
      "Latih fingertrick dan hafalkan algoritma sampai otomatis.",
      "Pelajari F2L intuitif / metode lebih efisien (CFOP).",
      "Latih lookahead: solve pelan tanpa berhenti.",
    ]);
    // TPS dan jeda berada di kategori sedang.
    expect(infer({ tps: 5.5, gerakan: 57, jeda: 25 }).rekomendasi).toEqual([
      "Latih algoritma yang sering dipakai agar eksekusi lebih cepat.",
      "Latihan slow turning untuk mengurangi waktu diam.",
    ]);
    expect(infer({ tps: 8, gerakan: 40, jeda: 5 }).rekomendasi).toEqual([
      "Performa seimbang, lanjutkan ke algoritma lanjutan (OLL/PLL penuh).",
    ]);
  });
});

describe("basis aturan", () => {
  it("konsekuen tiap rule sesuai sistem poin (dijelaskan di halaman Cara Kerja)", () => {
    expect(RULES).toHaveLength(27);
    const kombinasi = RULES.map(({ tps, gerakan, jeda }) => [tps, gerakan, jeda].join("/"));
    expect(new Set(kombinasi).size).toBe(27);
    for (const r of RULES) {
      const total = ["tps", "gerakan", "jeda"].reduce((s, k) => s + VARIABEL_INPUT[k].himpunan[r[k]].poin, 0);
      const harapan = PEMETAAN_POIN.find((p) => total >= p.min && total <= p.max).skor;
      expect(r.skor, `R${r.no}`).toBe(harapan);
    }
  });
});

// Toleransi ±0.05
const dekat = (nyata, harapan) => expect(Math.abs(nyata - harapan)).toBeLessThanOrEqual(0.05);

describe("infer() — Mamdani + centroid langkah 0.5", () => {
  it.each(KASUS_UJI)("$nama", ({ tps, gerakan, jeda, skor, kategori, aturan, manual }) => {
    const h = infer({ tps, gerakan, jeda });
    dekat(h.skor, skor);
    expect(h.kategori).toBe(kategori);
    expect(h.rules.filter((r) => r.alpha > 0).map((r) => r.no)).toEqual(aturan);
    if (manual) expect(Math.abs(h.skor - skor) / skor * 100).toBeLessThan(1);
  });

  it.each([
    [4, 58, 15, { pemula: 0.5, menengah: 0.5, mahir: 0 }, 2454.125],
    [7, 54, 15, { pemula: 0, menengah: 0.5, mahir: 0.5 }, 4570.875],
  ])("sesuai hasil antara perhitungan manual (%s, %s, %s)", (tps, gerakan, jeda, alphaOut, num) => {
    const h = infer({ tps, gerakan, jeda });
    expect(h.alphaOut).toEqual(alphaOut);
    expect(h.num).toBeCloseTo(num, 10);
    expect(h.den).toBeCloseTo(70.25, 10);
  });

  it("mengikuti kontrak output", () => {
    const h = infer({ tps: 4, gerakan: 58, jeda: 15 });
    expect(h.rules).toHaveLength(27);
    expect(h.xs).toHaveLength(201);
    expect(h.xs[200]).toBe(100);
    expect(h.num / h.den).toBeCloseTo(h.skor, 10);
    expect(Object.keys(h.mu.tps)).toEqual(["lambat", "sedang", "cepat"]);
    expect(h.rekomendasi.length).toBeGreaterThan(0);
  });
});
