/**
 * Unit tests for roundTo() in src/math/roundingUtils.js.
 *
 * CourtBook use: prices are calculated from hourly rates, durations and
 * percentage discounts, and then rounded to cents with roundTo(price, 2)
 * before they are shown and charged. A rounding error means the customer
 * is charged a different amount than the receipt shows.
 *
 * Expected rounding rule: values exactly halfway between two results are
 * rounded away from zero (commercial rounding), so a refund is always the
 * mirror image of the matching charge.
 */
import { describe, it, expect } from "vitest";
import { roundTo } from "../src/math/roundingUtils.js";

describe("roundTo", () => {
  describe("basic rounding", () => {
    it("rounds down when the next digit is below 5", () => {
      expect(roundTo(12.344, 2)).toBe(12.34);
    });

    it("rounds up when the next digit is above 5", () => {
      expect(roundTo(12.346, 2)).toBe(12.35);
    });

    it("rounds to one decimal place", () => {
      expect(roundTo(7.25, 1)).toBe(7.3);
    });

    it("rounds to a whole number with 0 decimals", () => {
      expect(roundTo(14.5, 0)).toBe(15);
      expect(roundTo(14.4, 0)).toBe(14);
    });

    it("leaves a value that already has fewer decimals unchanged", () => {
      expect(roundTo(9.9, 2)).toBe(9.9);
      expect(roundTo(15, 2)).toBe(15);
    });

    it("returns 0 for 0", () => {
      expect(roundTo(0, 2)).toBe(0);
    });
  });

  describe("half-way values (floating point edge cases)", () => {
    it.each([
      [1.005, 1.01],
      [1.255, 1.26],
      [12.345, 12.35],
      [0.285, 0.29],
      [2.675, 2.68]
    ])("roundTo(%d, 2) is %d", (value, expected) => {
      expect(roundTo(value, 2)).toBe(expected);
    });
  });

  describe("negative values (refunds)", () => {
    it("rounds a negative value to cents", () => {
      expect(roundTo(-12.346, 2)).toBe(-12.35);
    });

    it("rounds a negative half-way value away from zero, like the positive one", () => {
      expect(roundTo(-1.005, 2)).toBe(-1.01);
      expect(roundTo(-2.5, 0)).toBe(-3);
    });
  });

  describe("CourtBook price calculations", () => {
    it("rounds 1.5 hours at 13.90 €/h to 20.85 €", () => {
      expect(roundTo(1.5 * 13.9, 2)).toBe(20.85);
    });

    it("rounds a 15 % student discount on 18.90 € to 16.07 €", () => {
      expect(roundTo(18.9 * 0.85, 2)).toBe(16.07);
    });

    it("fixes floating point noise such as 0.1 + 0.2", () => {
      expect(roundTo(0.1 + 0.2, 2)).toBe(0.3);
    });
  });
});
