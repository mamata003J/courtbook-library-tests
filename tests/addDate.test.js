/**
 * Unit tests for addHours() in src/dates/addDateUtils.js.
 *
 * CourtBook use: a booking is stored as a start time and a duration in
 * hours (1, 1.5 or 2 h). The end time is calculated as
 * addHours(start, duration). The start time must stay unchanged, otherwise
 * the booking is saved with the wrong start.
 *
 * All dates are created with Date.UTC() and compared as timestamps so the
 * results do not depend on the time zone of the machine running the tests.
 */
import { describe, it, expect } from "vitest";
import { addHours } from "../src/dates/addDateUtils.js";

const HOUR = 60 * 60 * 1000;

/** Creates a Date from UTC parts (month is 1-12 for readability). */
const utc = (year, month, day, hour = 0, minute = 0) =>
  new Date(Date.UTC(year, month - 1, day, hour, minute));

describe("addHours", () => {
  it("adds one hour", () => {
    const start = utc(2026, 12, 14, 10);
    expect(addHours(start, 1).getTime()).toBe(utc(2026, 12, 14, 11).getTime());
  });

  it("adds several hours", () => {
    const start = utc(2026, 12, 14, 8);
    expect(addHours(start, 5).getTime()).toBe(utc(2026, 12, 14, 13).getTime());
  });

  it("returns the same moment when adding 0 hours", () => {
    const start = utc(2026, 12, 14, 10);
    expect(addHours(start, 0).getTime()).toBe(start.getTime());
  });

  it("subtracts hours when given a negative number", () => {
    const start = utc(2026, 12, 14, 10);
    expect(addHours(start, -3).getTime()).toBe(utc(2026, 12, 14, 7).getTime());
  });

  it("rolls over to the next day after midnight", () => {
    const start = utc(2026, 12, 14, 22);
    expect(addHours(start, 3).getTime()).toBe(utc(2026, 12, 15, 1).getTime());
  });

  it("rolls over to the next year", () => {
    const start = utc(2026, 12, 31, 23);
    expect(addHours(start, 2).getTime()).toBe(utc(2027, 1, 1, 1).getTime());
  });

  it("supports a 1.5 hour booking (adds 90 minutes)", () => {
    const start = utc(2026, 12, 14, 10, 0);
    expect(addHours(start, 1.5).getTime()).toBe(utc(2026, 12, 14, 11, 30).getTime());
  });

  it("adds exactly hours * 3 600 000 milliseconds", () => {
    const start = utc(2026, 6, 1, 12);
    expect(addHours(start, 24).getTime() - start.getTime()).toBe(24 * HOUR);
  });

  it("returns a Date object", () => {
    expect(addHours(utc(2026, 12, 14, 10), 1)).toBeInstanceOf(Date);
  });

  it("does not modify the original date (booking start must stay the same)", () => {
    const start = utc(2026, 12, 14, 10);
    const originalTime = start.getTime();
    addHours(start, 2);
    expect(start.getTime()).toBe(originalTime);
  });

  it("returns a new Date object, not the argument", () => {
    const start = utc(2026, 12, 14, 10);
    expect(addHours(start, 1)).not.toBe(start);
  });
});
