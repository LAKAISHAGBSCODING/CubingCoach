import { describe, it, expect } from "vitest";
import { trap, clamp, fuzzifikasi } from "../src/fuzzy/membership.js";
import { VARIABEL_INPUT } from "../src/fuzzy/config.js";

describe("trap() — fungsi keanggotaan trapesium", () => {
  it.each([
    [0, [0, 0, 3, 5], 1],
    [4, [0, 0, 3, 5], 0.5],
    [5, [3, 5, 6, 8], 1],
    [12, [6, 8, 12, 12], 1],
    [15, [0, 0, 10, 20], 0.5],
    [6, [0, 0, 3, 5], 0],
  ])("trap(%s, %j) = %s", (x, param, hasil) => {
    expect(trap(x, param)).toBeCloseTo(hasil, 10);
  });

  it("bagian turun dihitung (d − x) / (d − c)", () => {
    expect(trap(7, [3, 5, 6, 8])).toBeCloseTo(0.5, 10);
  });
});

describe("fuzzifikasi()", () => {
  it("nilai di luar semesta di-clamp", () => {
    expect(clamp(200, VARIABEL_INPUT.gerakan.semesta)).toBe(150);
    expect(fuzzifikasi(200, VARIABEL_INPUT.gerakan).boros).toBe(1);
    expect(fuzzifikasi(-5, VARIABEL_INPUT.tps).lambat).toBe(1);
  });
});
