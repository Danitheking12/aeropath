import { NUMERIC_EPSILON } from './constants.js';

/**
 * Convert degrees to radians.
 * @param {number} degrees
 * @returns {number}
 */
export function degToRad(degrees) {
  return (degrees * Math.PI) / 180;
}

/**
 * Convert radians to degrees.
 * @param {number} radians
 * @returns {number}
 */
export function radToDeg(radians) {
  return (radians * 180) / Math.PI;
}

/**
 * Clamp value to [min, max].
 * @param {number} value
 * @param {number} min
 * @param {number} max
 * @returns {number}
 */
export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

/**
 * True when |a - b| <= epsilon.
 * @param {number} a
 * @param {number} b
 * @param {number} [epsilon]
 * @returns {boolean}
 */
export function approxEqual(a, b, epsilon = NUMERIC_EPSILON) {
  return Math.abs(a - b) <= epsilon;
}

/**
 * True when value is a finite number (not NaN/±Infinity).
 * @param {unknown} value
 * @returns {value is number}
 */
export function isFiniteNumber(value) {
  return typeof value === 'number' && Number.isFinite(value);
}

/**
 * Positive square root; returns 0 for slightly negative inputs from rounding.
 * @param {number} value
 * @returns {number}
 */
export function safeSqrt(value) {
  return value <= 0 ? 0 : Math.sqrt(value);
}

/**
 * Linearly interpolate between a and b.
 * @param {number} a
 * @param {number} b
 * @param {number} t - parameter in [0, 1]
 * @returns {number}
 */
export function lerp(a, b, t) {
  return a + (b - a) * t;
}

/**
 * Decompose speed and launch angle into horizontal and vertical components.
 * Angle is measured from the horizontal (0° = flat, 90° = straight up).
 *
 * @param {number} speed - initial speed (m/s)
 * @param {number} angleRad - launch angle (radians)
 * @returns {{ vx: number, vy: number }}
 */
export function decomposeVelocity(speed, angleRad) {
  return {
    vx: speed * Math.cos(angleRad),
    vy: speed * Math.sin(angleRad),
  };
}
