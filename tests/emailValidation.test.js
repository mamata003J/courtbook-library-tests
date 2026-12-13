/**
 * Unit tests for isEmail() in src/validation/emailValidationUtils.js.
 *
 * CourtBook use: every new account is registered with an email address,
 * which is used for login, booking confirmations and cancellation notices.
 * An invalid address means the user never receives their confirmation, so
 * isEmail() is a MoSCoW "Must have" function.
 *
 * Expected behaviour (from the JSDoc "Checks if a string is a valid email"):
 * returns a boolean, true only for strings of the form local@domain.tld.
 */
import { describe, it, expect } from "vitest";
import { isEmail } from "../src/validation/emailValidationUtils.js";

describe("isEmail", () => {
  describe("accepts valid addresses", () => {
    it.each([
      "user@example.com",
      "first.last@lab.fi",
      "user+courts@student.lab.fi",
      "a1@b2.io",
      "UPPER@EXAMPLE.COM"
    ])("returns true for %s", (address) => {
      expect(isEmail(address)).toBe(true);
    });
  });

  describe("rejects invalid addresses", () => {
    it.each([
      ["an empty string", ""],
      ["a string without @", "userexample.com"],
      ["a missing local part", "@example.com"],
      ["a missing domain", "user@"],
      ["a domain without a top-level domain", "user@example"],
      ["a domain that starts with a dot", "user@.com"],
      ["a domain that ends with a dot", "user@example."],
      ["two @ symbols", "user@@example.com"],
      ["two separate @ parts", "user@one@example.com"],
      ["a space in the local part", "user name@example.com"],
      ["a space in the domain", "user@exa mple.com"],
      ["surrounding whitespace", " user@example.com "]
    ])("returns false for %s (%j)", (_description, address) => {
      expect(isEmail(address)).toBe(false);
    });
  });

  it("always returns a boolean", () => {
    expect(typeof isEmail("user@example.com")).toBe("boolean");
    expect(typeof isEmail("not an email")).toBe("boolean");
  });
});
