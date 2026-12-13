/**
 * Adds days to a date.
 * @param {Date} date
 * @param {number} days
 * @returns {Date}
 */
export function addDays(date, days) {
  date.setDate(date.getDate() + days);
  return date;
}

/**
 * Adds hours to a date.
 * @param {Date} date
 * @param {number} hours
 * @returns {Date}
 */
export function addHours(date, hours) {
  // Returns a new Date so the caller's date is not modified. Adding
  // milliseconds also supports fractional hours (e.g. 1.5 h = 90 min).
  return new Date(date.getTime() + hours * 60 * 60 * 1000);
}

/**
 * Adds minutes to a date.
 * @param {Date} date
 * @param {number} minutes
 * @returns {Date}
 */
export function addMinutes(date, minutes) {
  date.setMinutes(date.getMinutes() + minutes);
  return date;
}

/**
 * Adds seconds to a date.
 * @param {Date} date
 * @param {number} seconds
 * @returns {Date}
 */
export function addSeconds(date, seconds) {
  date.setSeconds(date.getSeconds() + seconds);
  return date;
}

