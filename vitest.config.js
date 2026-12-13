/**
 * Vitest configuration.
 *
 * - Tests live in tests/ and are named *.test.js.
 * - Coverage is measured with the V8 provider and written as an lcov file
 *   (coverage/lcov.info), which the Coveralls GitHub Action uploads.
 * - Coverage is limited to the six library files that contain the ten
 *   functions selected for testing (MoSCoW "Must have"). The rest of the
 *   library was deliberately left untested, so including it would only
 *   measure that decision, not the quality of the tests.
 */
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.js"],
    reporters: ["verbose"],
    coverage: {
      provider: "v8",
      reporter: ["text", "lcov", "html"],
      reportsDirectory: "coverage",
      // Write the report even when tests fail, so Coveralls still gets data
      // while known library bugs are open.
      reportOnFailure: true,
      include: [
        "src/validation/emailValidationUtils.js",
        "src/validation/passwordValidationUtils.js",
        "src/dates/compareDateUtils.js",
        "src/dates/addDateUtils.js",
        "src/math/statisticsUtils.js",
        "src/math/roundingUtils.js"
      ]
    }
  }
});
