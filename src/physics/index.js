/**
 * AeroPath physics engine — public API
 *
 * Vacuum projectile motion with analytic equations.
 * Structured for future drag models via airResistance.
 */

export {
  DEFAULT_GRAVITY,
  DEFAULT_TRAJECTORY_SAMPLES,
  MIN_TRAJECTORY_SAMPLES,
  MAX_TRAJECTORY_SAMPLES,
  NUMERIC_EPSILON,
  DragModel,
} from './constants.js';

export {
  degToRad,
  radToDeg,
  clamp,
  approxEqual,
  isFiniteNumber,
  safeSqrt,
  lerp,
  decomposeVelocity,
} from './math.js';

export {
  SpeedUnit,
  LengthUnit,
  AngleUnit,
  speedToMetersPerSecond,
  speedFromMetersPerSecond,
  lengthToMeters,
  lengthFromMeters,
  angleToRadians,
  angleFromRadians,
  normalizeSimulationInputs,
} from './units.js';

export {
  resolveComponents,
  timeToApex,
  maximumHeight,
  timeOfFlight,
  horizontalRange,
  computeMetrics,
  positionAt,
  velocityAt,
  stateAt,
} from './projectileMotion.js';

export {
  resolveSampleCount,
  buildTimeSamples,
  generateTrajectory,
  trajectoryToSeries,
} from './trajectory.js';

export { isDragEnabled, integrateWithDrag, applyDragIfEnabled } from './airResistance.js';

export { simulate, simulateMetricsOnly } from './simulate.js';
