import { NUMERIC_EPSILON } from './constants.js';
import { decomposeVelocity, safeSqrt, isFiniteNumber } from './math.js';

/**
 * @typedef {Object} ProjectileParams
 * @property {number} initialVelocity - m/s
 * @property {number} launchAngleRad - radians from horizontal
 * @property {number} gravity - m/s² (positive magnitude)
 * @property {number} launchHeight - m above landing plane (y = 0)
 */

/**
 * @typedef {Object} ProjectileComponents
 * @property {number} vx0 - initial horizontal velocity (m/s)
 * @property {number} vy0 - initial vertical velocity (m/s)
 * @property {number} gravity - m/s²
 * @property {number} launchHeight - m
 */

/**
 * @typedef {Object} ProjectileMetrics
 * @property {number} timeOfFlight - s until y = 0 (landing)
 * @property {number} maxHeight - m (apex above y = 0)
 * @property {number} range - m (horizontal distance at landing)
 * @property {number} timeToApex - s
 */

/**
 * @typedef {Object} KinematicState
 * @property {number} t - time (s)
 * @property {number} x - horizontal position (m)
 * @property {number} y - vertical position (m)
 * @property {number} vx - horizontal velocity (m/s)
 * @property {number} vy - vertical velocity (m/s)
 */

/**
 * Validate and decompose launch parameters once (cheap for slider re-runs).
 * @param {ProjectileParams} params
 * @returns {ProjectileComponents}
 */
export function resolveComponents(params) {
  const { initialVelocity, launchAngleRad, gravity, launchHeight } = params;

  if (!isFiniteNumber(initialVelocity) || initialVelocity < 0) {
    throw new RangeError('initialVelocity must be a non-negative finite number');
  }
  if (!isFiniteNumber(gravity) || gravity <= 0) {
    throw new RangeError('gravity must be a positive finite number');
  }
  if (!isFiniteNumber(launchHeight) || launchHeight < 0) {
    throw new RangeError('launchHeight must be a non-negative finite number');
  }
  if (!isFiniteNumber(launchAngleRad)) {
    throw new RangeError('launchAngleRad must be a finite number');
  }

  const { vx, vy } = decomposeVelocity(initialVelocity, launchAngleRad);

  return {
    vx0: vx,
    vy0: vy,
    gravity,
    launchHeight,
  };
}

/**
 * Time to reach vertical velocity zero (apex), if projectile rises.
 * @param {ProjectileComponents} c
 * @returns {number}
 */
export function timeToApex(c) {
  if (c.vy0 <= 0) {
    return 0;
  }
  return c.vy0 / c.gravity;
}

/**
 * Maximum height above the landing plane (y = 0).
 * Uses y(t) = y0 + v0y·t − ½g·t² at apex, or launch height if never rising.
 *
 * @param {ProjectileComponents} c
 * @returns {number}
 */
export function maximumHeight(c) {
  if (c.vy0 <= 0) {
    return c.launchHeight;
  }
  return c.launchHeight + (c.vy0 * c.vy0) / (2 * c.gravity);
}

/**
 * Time of flight until the projectile returns to y = 0 (ground).
 *
 * Solves: 0 = y0 + v0y·t − ½g·t²  →  t = (v0y + √(v0y² + 2g·y0)) / g
 *
 * @param {ProjectileComponents} c
 * @returns {number}
 */
export function timeOfFlight(c) {
  const discriminant = c.vy0 * c.vy0 + 2 * c.gravity * c.launchHeight;

  if (discriminant < -NUMERIC_EPSILON) {
    return 0;
  }

  const root = safeSqrt(Math.max(0, discriminant));
  const t = (c.vy0 + root) / c.gravity;

  return t > 0 ? t : 0;
}

/**
 * Horizontal range at landing (y = 0).
 * @param {ProjectileComponents} c
 * @param {number} [flightTime] - optional precomputed time of flight
 * @returns {number}
 */
export function horizontalRange(c, flightTime = timeOfFlight(c)) {
  return c.vx0 * flightTime;
}

/**
 * Compute summary metrics in one pass (reuses flight time).
 * @param {ProjectileParams} params
 * @returns {ProjectileMetrics}
 */
export function computeMetrics(params) {
  const c = resolveComponents(params);
  const tFlight = timeOfFlight(c);

  return {
    timeOfFlight: tFlight,
    maxHeight: maximumHeight(c),
    range: horizontalRange(c, tFlight),
    timeToApex: timeToApex(c),
  };
}

/**
 * Position at time t (vacuum, constant g downward).
 * x(t) = v0x·t
 * y(t) = y0 + v0y·t − ½g·t²
 *
 * @param {ProjectileComponents} c
 * @param {number} t
 * @returns {{ x: number, y: number }}
 */
export function positionAt(c, t) {
  return {
    x: c.vx0 * t,
    y: c.launchHeight + c.vy0 * t - 0.5 * c.gravity * t * t,
  };
}

/**
 * Velocity at time t (vacuum).
 * vx(t) = v0x
 * vy(t) = v0y − g·t
 *
 * @param {ProjectileComponents} c
 * @param {number} t
 * @returns {{ vx: number, vy: number }}
 */
export function velocityAt(c, t) {
  return {
    vx: c.vx0,
    vy: c.vy0 - c.gravity * t,
  };
}

/**
 * Full kinematic state at time t.
 * @param {ProjectileComponents} c
 * @param {number} t
 * @returns {KinematicState}
 */
export function stateAt(c, t) {
  const { x, y } = positionAt(c, t);
  const { vx, vy } = velocityAt(c, t);

  return { t, x, y, vx, vy };
}
