import {
  DEFAULT_TRAJECTORY_SAMPLES,
  MIN_TRAJECTORY_SAMPLES,
  MAX_TRAJECTORY_SAMPLES,
} from './constants.js';
import { clamp, isFiniteNumber } from './math.js';
import { resolveComponents, timeOfFlight, stateAt } from './projectileMotion.js';

/**
 * @typedef {import('./projectileMotion.js').KinematicState} TrajectoryPoint
 */

/**
 * @typedef {Object} TrajectoryOptions
 * @property {number} [sampleCount] - number of points including t = 0 and t = T
 * @property {number} [maxTime] - cap sampling (defaults to time of flight)
 * @property {boolean} [includeLanding] - force final point at t = T (default true)
 */

/**
 * Clamp and validate sample count for real-time UI updates.
 * @param {number} [requested]
 * @returns {number}
 */
export function resolveSampleCount(requested = DEFAULT_TRAJECTORY_SAMPLES) {
  if (!isFiniteNumber(requested)) {
    return DEFAULT_TRAJECTORY_SAMPLES;
  }
  return Math.floor(
    clamp(requested, MIN_TRAJECTORY_SAMPLES, MAX_TRAJECTORY_SAMPLES),
  );
}

/**
 * Build evenly spaced time stamps from 0 through duration.
 * Uses inclusive endpoints for chart libraries.
 *
 * @param {number} duration
 * @param {number} count
 * @returns {number[]}
 */
export function buildTimeSamples(duration, count) {
  const n = resolveSampleCount(count);

  if (duration <= 0 || n <= 1) {
    return [0];
  }

  const times = new Array(n);
  const dt = duration / (n - 1);

  for (let i = 0; i < n; i++) {
    times[i] = i * dt;
  }

  // Snap last sample to exact duration to avoid floating-point drift on plots.
  times[n - 1] = duration;

  return times;
}

/**
 * Generate trajectory points for graphing { x, y, t, vx, vy }.
 * Optimized: single resolveComponents + one timeOfFlight; O(n) sampling loop.
 *
 * @param {import('./projectileMotion.js').ProjectileParams} params
 * @param {TrajectoryOptions} [options]
 * @returns {TrajectoryPoint[]}
 */
export function generateTrajectory(params, options = {}) {
  const components = resolveComponents(params);
  const flightTime = timeOfFlight(components);
  const duration =
    options.maxTime !== undefined
      ? Math.min(options.maxTime, flightTime)
      : flightTime;

  const count = resolveSampleCount(options.sampleCount);
  const times = buildTimeSamples(duration, count);
  const points = new Array(times.length);

  for (let i = 0; i < times.length; i++) {
    points[i] = stateAt(components, times[i]);
  }

  if (options.includeLanding !== false && flightTime > 0 && duration >= flightTime) {
    const last = points[points.length - 1];
    if (last.t < flightTime) {
      points.push(stateAt(components, flightTime));
    } else {
      points[points.length - 1] = stateAt(components, flightTime);
    }
  }

  return points;
}

/**
 * Split trajectory into chart-friendly series (avoids repeated mapping in React).
 * @param {TrajectoryPoint[]} points
 * @returns {{
 *   t: number[],
 *   x: number[],
 *   y: number[],
 *   vx: number[],
 *   vy: number[],
 * }}
 */
export function trajectoryToSeries(points) {
  const len = points.length;
  const t = new Array(len);
  const x = new Array(len);
  const y = new Array(len);
  const vx = new Array(len);
  const vy = new Array(len);

  for (let i = 0; i < len; i++) {
    const p = points[i];
    t[i] = p.t;
    x[i] = p.x;
    y[i] = p.y;
    vx[i] = p.vx;
    vy[i] = p.vy;
  }

  return { t, x, y, vx, vy };
}
