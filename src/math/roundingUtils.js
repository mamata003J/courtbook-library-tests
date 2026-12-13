
/**
 * Rounds a number down.
 * @param {number} n - Input number.
 * @returns {number} Floored number.
 */
export function floor(n) {
  return Math.floor(n);
}

/**
 * Rounds a number up.
 * @param {number} n - Input number.
 * @returns {number} Ceiled number.
 */
export function ceil(n) {
  return Math.ceil(n);
}

/**
 * Rounds a number to a fixed number of decimals.
 * @param {number} n - Input number.
 * @param {number} decimals - Decimal places.
 * @returns {number} Rounded value.
 */
export function roundTo(n, decimals) {
  const factor = 10 ** decimals;
  // toPrecision(15) removes binary floating point noise (1.005 * 100 is
  // 100.49999999999999), and rounding the absolute value rounds halves
  // away from zero for negative numbers too.
  const scaled = Number((Math.abs(n) * factor).toPrecision(15));
  return (Math.sign(n) * Math.round(scaled)) / factor;
}
