/**
 * Unit tests for isBefore(), isAfter() and differenceInDays()
 * in src/dates/compareDateUtils.js.
 *
 * CourtBook use:
 *  - isBefore()/isAfter() check that a booking starts in the future, that
 *    its start is before its end, and whether two bookings on the same
 *    court overlap (a double booking).
 *  - differenceInDays() applies the cancellation policy (free cancellation
 *    at least 1 day before) and the 14-day advance booking limit.
 *
 * All dates are created with Date.UTC() so the results do not depend on
 * the time zone or daylight saving time of the machine running the tests.
 */
import { describe, it, expect } from "vitest";
import {
  isBefore,
  isAfter,
  differenceInDays
} from "../src/dates/compareDateUtils.js";

/** Creates a Date from UTC parts (month is 1-12 for readability). */
const utc = (year, month, day, hour = 0, minute = 0, second = 0, ms = 0) =>
  new Date(Date.UTC(year, month - 1, day, hour, minute, second, ms));

const earlier = utc(2026, 12, 13, 10);
const later = utc(2026, 12, 13, 12);

describe("isBefore", () => {
  it("returns true when the first date is earlier", () => {
    expect(isBefore(earlier, later)).toBe(true);
  });

  it("returns false when the first date is later", () => {
    expect(isBefore(later, earlier)).toBe(false);
  });

  it("returns false when both dates are the same moment", () => {
    expect(isBefore(earlier, utc(2026, 12, 13, 10))).toBe(false);
  });

  it("detects a difference of one millisecond", () => {
    expect(isBefore(utc(2026, 1, 1, 0, 0, 0, 0), utc(2026, 1, 1, 0, 0, 0, 1))).toBe(true);
  });

  it("works across years", () => {
    expect(isBefore(utc(2026, 12, 31, 23, 59), utc(2027, 1, 1, 0, 0))).toBe(true);
  });

  it("returns false if either date is invalid", () => {
    expect(isBefore(new Date("not a date"), later)).toBe(false);
    expect(isBefore(earlier, new Date("not a date"))).toBe(false);
  });

  it("does not modify its arguments", () => {
    const a = utc(2026, 5, 1);
    const b = utc(2026, 5, 2);
    isBefore(a, b);
    expect(a.getTime()).toBe(utc(2026, 5, 1).getTime());
    expect(b.getTime()).toBe(utc(2026, 5, 2).getTime());
  });
});

describe("isAfter", () => {
  it("returns true when the first date is later", () => {
    expect(isAfter(later, earlier)).toBe(true);
  });

  it("returns false when the first date is earlier", () => {
    expect(isAfter(earlier, later)).toBe(false);
  });

  it("returns false when both dates are the same moment", () => {
    expect(isAfter(later, utc(2026, 12, 13, 12))).toBe(false);
  });

  it("detects a difference of one millisecond", () => {
    expect(isAfter(utc(2026, 1, 1, 0, 0, 0, 1), utc(2026, 1, 1, 0, 0, 0, 0))).toBe(true);
  });

  it("returns false if either date is invalid", () => {
    expect(isAfter(new Date("not a date"), earlier)).toBe(false);
    expect(isAfter(later, new Date("not a date"))).toBe(false);
  });

  it("is the exact opposite of isBefore for two different dates", () => {
    expect(isAfter(later, earlier)).toBe(!isBefore(later, earlier));
    expect(isAfter(earlier, later)).toBe(!isBefore(earlier, later));
  });
});

describe("double booking check built from isBefore/isAfter", () => {
  /** Two bookings overlap if each one starts before the other ends. */
  const overlaps = (startA, endA, startB, endB) =>
    isBefore(startA, endB) && isAfter(endA, startB);

  it("detects overlapping bookings on the same court", () => {
    expect(overlaps(utc(2026, 12, 14, 10), utc(2026, 12, 14, 12),
      utc(2026, 12, 14, 11), utc(2026, 12, 14, 13))).toBe(true);
  });

  it("allows back-to-back bookings (one ends when the next starts)", () => {
    expect(overlaps(utc(2026, 12, 14, 10), utc(2026, 12, 14, 11),
      utc(2026, 12, 14, 11), utc(2026, 12, 14, 12))).toBe(false);
  });
});

describe("differenceInDays", () => {
  it("returns 0 for the same moment", () => {
    expect(differenceInDays(earlier, utc(2026, 12, 13, 10))).toBe(0);
  });

  it("returns 1 for dates exactly one day apart", () => {
    expect(differenceInDays(utc(2026, 12, 14), utc(2026, 12, 13))).toBe(1);
  });

  it("returns a positive value when the first date is later", () => {
    expect(differenceInDays(utc(2026, 12, 27), utc(2026, 12, 13))).toBe(14);
  });

  it("returns a negative value when the first date is earlier", () => {
    expect(differenceInDays(utc(2026, 12, 13), utc(2026, 12, 27))).toBe(-14);
  });

  it("works across a month boundary", () => {
    expect(differenceInDays(utc(2026, 3, 1), utc(2026, 1, 31))).toBe(29);
  });

  it("works across a year boundary", () => {
    expect(differenceInDays(utc(2027, 1, 1), utc(2026, 12, 31))).toBe(1);
  });

  it("counts 29 February in a leap year", () => {
    expect(differenceInDays(utc(2028, 3, 1), utc(2028, 2, 28))).toBe(2);
  });

  it("returns 365 for one full non-leap year", () => {
    expect(differenceInDays(utc(2027, 1, 1), utc(2026, 1, 1))).toBe(365);
  });

  it("returns NaN when a date is invalid", () => {
    expect(differenceInDays(new Date("not a date"), earlier)).toBeNaN();
  });
});
