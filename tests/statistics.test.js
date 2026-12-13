/**
 * Unit tests for sum() in src/math/statisticsUtils.js.
 *
 * CourtBook use: the checkout adds up the prices of all items in the
 * basket (court hours, racket rental, ball tubes). The basket may also be
 * empty, for example after the user removes the last item, so sum([]) must
 * return 0 instead of crashing the checkout page.
 */
import { describe, it, expect } from "vitest";
import { sum } from "../src/math/statisticsUtils.js";

describe("sum", () => {
  it("adds positive integers", () => {
    expect(sum([1, 2, 3, 4])).toBe(10);
  });

  it("returns the only value of a one-item array", () => {
    expect(sum([12])).toBe(12);
  });

  it("returns 0 for an empty array (empty basket)", () => {
    expect(sum([])).toBe(0);
  });

  it("handles negative numbers (discounts and refunds)", () => {
    expect(sum([20, -5, -2.5])).toBe(12.5);
  });

  it("returns 0 when values cancel each other out", () => {
    expect(sum([10, -10])).toBe(0);
  });

  it("adds decimal prices to within floating point precision", () => {
    expect(sum([12.9, 3.5, 4.2])).toBeCloseTo(20.6, 10);
    expect(sum([0.1, 0.2])).toBeCloseTo(0.3, 10);
  });

  it("adds zeros", () => {
    expect(sum([0, 0, 0])).toBe(0);
  });

  it("handles large values", () => {
    expect(sum([1e9, 2e9, 3e9])).toBe(6e9);
  });

  it("adds a long list of values (a month of bookings)", () => {
    const prices = Array.from({ length: 31 }, () => 15);
    expect(sum(prices)).toBe(465);
  });

  it("does not modify the input array", () => {
    const prices = [5, 10, 15];
    sum(prices);
    expect(prices).toEqual([5, 10, 15]);
  });
});
