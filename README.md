# CourtBook library tests

[![Tests and coverage](https://github.com/mamata003J/courtbook-library-tests/actions/workflows/ci.yml/badge.svg)](https://github.com/mamata003J/courtbook-library-tests/actions/workflows/ci.yml)
[![Coverage Status](https://coveralls.io/repos/github/mamata003J/courtbook-library-tests/badge.svg?branch=main)](https://coveralls.io/github/mamata003J/courtbook-library-tests?branch=main)

Unit tests for the [AT00CK37-3004 JavaScript utility library](https://github.com/petri-rantanen/AT00CK37-3004),
written for the LAB University of Applied Sciences software testing assignment.

The tests target the ten library functions that matter most to **CourtBook**,
an imaginary web application for booking sports courts (badminton, tennis,
padel) at a university sports centre. Users register with an email address
and password, book courts by the hour and pay online.

## Tested functions

| Library file | Function | Used in CourtBook for |
|---|---|---|
| `validation/emailValidationUtils.js` | `isEmail` | Registration |
| `validation/passwordValidationUtils.js` | `hasMinimumLength` | Password policy |
| `validation/passwordValidationUtils.js` | `hasUppercase` | Password policy |
| `validation/passwordValidationUtils.js` | `hasNumber` | Password policy |
| `dates/compareDateUtils.js` | `isBefore` | Booking times, double booking check |
| `dates/compareDateUtils.js` | `isAfter` | Booking times, double booking check |
| `dates/compareDateUtils.js` | `differenceInDays` | Cancellation policy, advance booking limit |
| `dates/addDateUtils.js` | `addHours` | Booking end time |
| `math/statisticsUtils.js` | `sum` | Basket total |
| `math/roundingUtils.js` | `roundTo` | Rounding prices to cents |

Bugs found by the tests are reported in the
[issue tracker](https://github.com/mamata003J/courtbook-library-tests/issues).

## Project structure

```
.github/workflows/ci.yml   GitHub Actions pipeline (tests + Coveralls)
src/                       The library under test (copied from the original repository)
tests/                     Unit tests, one file per tested library file
vitest.config.js           Test runner and coverage configuration
```

## Running the tests locally

Requires Node.js 22.12 or newer (developed with Node.js 24).

```bash
npm ci            # install the exact dependency versions from package-lock.json
npm test          # run the unit tests
npm run coverage  # run the tests and write a coverage report to coverage/
```

## Continuous integration

Every push and pull request runs `.github/workflows/ci.yml` on GitHub Actions.
The workflow installs Node.js 24 and the dependencies, runs the tests with
coverage, and uploads `coverage/lcov.info` to Coveralls. The Coveralls upload
uses the automatic `GITHUB_TOKEN`, so no secrets are stored in the repository.

## License

The library in `src/` is © 2026 Petri Rantanen, licensed under the Apache
License 2.0 (see `LICENSE`).
