import { DEFAULT_GRAVITY, DEFAULT_TRAJECTORY_SAMPLES } from './constants.js';
import { normalizeSimulationInputs } from './units.js';
import { applyDragIfEnabled } from './airResistance.js';
import { computeMetrics, resolveComponents } from './projectileMotion.js';
import { generateTrajectory, trajectoryToSeries } from './trajectory.js';

/**
 * @typedef {import('./projectileMotion.js').ProjectileParams} ProjectileParams
 * @typedef {import('./projectileMotion.js').ProjectileMetrics} ProjectileMetrics
 * @typedef {import('./projectileMotion.js').KinematicState} KinematicState
 * @typedef {import('./airResistance.js').DragParameters} DragParameters
 */

/**
 * @typedef {Object} SimulationInput
 * @property {number} initialVelocity
 * @property {number} launchAngle - interpreted per angleUnit
 * @property {number} [gravity]
 * @property {number} [launchHeight]
 * @property {string} [velocityUnit]
 * @property {string} [angleUnit]
 * @property {string} [lengthUnit]
 * @property {number} [sampleCount]
 * @property {DragParameters} [drag]
 */

/**
 * @typedef {Object} SimulationResult
 * @property {ProjectileMetrics} metrics
 * @property {KinematicState[]} trajectory
 * @property {{
 *   t: number[],
 *   x: number[],
 *   y: number[],
 *   vx: number[],
 *   vy: number[],
 * }} series
 * @property {ProjectileParams} params - normalized SI inputs used
 * @property {import('./projectileMotion.js').ProjectileComponents} components
 */

/**
 * Primary simulation entry point for AeroPath.
 *
 * Accepts UI-friendly units, runs vacuum kinematics, returns metrics plus
 * plot-ready trajectory data. Drag is routed through airResistance when enabled.
 *
 * @param {SimulationInput} input
 * @returns {SimulationResult}
 */
export function simulate(input) {
  const normalized = normalizeSimulationInputs({
    initialVelocity: input.initialVelocity,
    launchAngle: input.launchAngle,
    launchHeight: input.launchHeight ?? 0,
    gravity: input.gravity ?? DEFAULT_GRAVITY,
    velocityUnit: input.velocityUnit,
    angleUnit: input.angleUnit,
    lengthUnit: input.lengthUnit,
  });

  const params = {
    initialVelocity: normalized.initialVelocity,
    launchAngleRad: normalized.launchAngleRad,
    gravity: normalized.gravity,
    launchHeight: normalized.launchHeight,
  };

  const components = resolveComponents(params);
  const metrics = computeMetrics(params);
  const trajectory = generateTrajectory(params, {
    sampleCount: input.sampleCount ?? DEFAULT_TRAJECTORY_SAMPLES,
  });
  const series = trajectoryToSeries(trajectory);

  const vacuumResult = {
    metrics,
    trajectory,
    series,
    params,
    components,
  };

  return applyDragIfEnabled(vacuumResult, input.drag);
}

/**
 * Lightweight path for slider scrubbing: metrics only, no trajectory array.
 * @param {SimulationInput} input
 * @returns {ProjectileMetrics}
 */
export function simulateMetricsOnly(input) {
  const normalized = normalizeSimulationInputs({
    initialVelocity: input.initialVelocity,
    launchAngle: input.launchAngle,
    launchHeight: input.launchHeight ?? 0,
    gravity: input.gravity ?? DEFAULT_GRAVITY,
    velocityUnit: input.velocityUnit,
    angleUnit: input.angleUnit,
    lengthUnit: input.lengthUnit,
  });

  return computeMetrics({
    initialVelocity: normalized.initialVelocity,
    launchAngleRad: normalized.launchAngleRad,
    gravity: normalized.gravity,
    launchHeight: normalized.launchHeight,
  });
}
