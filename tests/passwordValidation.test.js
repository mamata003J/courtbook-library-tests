/**
 * Unit tests for hasMinimumLength(), hasUppercase() and hasNumber()
 * in src/validation/passwordValidationUtils.js.
 *
 * CourtBook use: the registration form enforces a password policy of at
 * least 8 characters with at least one uppercase letter and one digit.
 * A broken check either locks valid users out or lets weak passwords in,
 * so these three functions are MoSCoW "Must have" functions.
 *
 * CourtBook is a Finnish application, so names and passwords may contain
 * the letters Å, Ä and Ö. These are treated as normal uppercase letters.
 */
import { describe, it, expect } from "vitest";
import {
  hasMinimumLength,
  hasUppercase,
  hasNumber
} from "../src/validation/passwordValidationUtils.js";

describe("hasMinimumLength", () => {
  it("returns true when the length is exactly the minimum (boundary)", () => {
    expect(hasMinimumLength("abcdefgh", 8)).toBe(true);
  });

  it("returns false when the string is one character too short", () => {
    expect(hasMinimumLength("abcdefg", 8)).toBe(false);
  });

  it("returns true when the string is longer than the minimum", () => {
    expect(hasMinimumLength("abcdefghijklmnop", 8)).toBe(true);
  });

  it("returns false for an empty string when a minimum is required", () => {
    expect(hasMinimumLength("", 8)).toBe(false);
  });

  it("returns true for an empty string when the minimum is 0", () => {
    expect(hasMinimumLength("", 0)).toBe(true);
  });

  it("counts spaces and special characters as characters", () => {
    expect(hasMinimumLength("a b!c d?", 8)).toBe(true);
  });

  it("counts Finnish letters as one character each", () => {
    expect(hasMinimumLength("ääkkönen", 8)).toBe(true);
  });
});

describe("hasUppercase", () => {
  it.each([
    ["at the start", "Password"],
    ["at the end", "passworD"],
    ["in the middle", "pasSword"],
    ["only uppercase", "PASSWORD"],
    ["Finnish uppercase Ä", "Äiti1234"],
    ["Finnish uppercase Ö", "salasanaÖ"]
  ])("returns true with an uppercase letter %s", (_description, value) => {
    expect(hasUppercase(value)).toBe(true);
  });

  it.each([
    ["only lowercase", "password"],
    ["only digits", "12345678"],
    ["only special characters", "!#%&/()="],
    ["an empty string", ""],
    ["Finnish lowercase only", "äöå"]
  ])("returns false for %s", (_description, value) => {
    expect(hasUppercase(value)).toBe(false);
  });
});

describe("hasNumber", () => {
  it.each([
    ["a digit at the end", "Password1"],
    ["a digit at the start", "1password"],
    ["only digits", "2026"],
    ["the digit zero", "pass0word"]
  ])("returns true for %s", (_description, value) => {
    expect(hasNumber(value)).toBe(true);
  });

  it.each([
    ["only letters", "Password"],
    ["an empty string", ""],
    ["special characters only", "!@#$%"],
    ["a number written as a word", "PasswordOne"]
  ])("returns false for %s", (_description, value) => {
    expect(hasNumber(value)).toBe(false);
  });

  it("always returns a boolean", () => {
    expect(typeof hasNumber("abc1")).toBe("boolean");
    expect(typeof hasNumber("abc")).toBe("boolean");
  });
});
