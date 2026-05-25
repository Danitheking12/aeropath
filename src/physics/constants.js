/**
 * Physical and simulation defaults for AeroPath.
 * SI base units unless noted otherwise.
 */

/** Standard gravitational acceleration near Earth's surface (m/s²). */
export const DEFAULT_GRAVITY = 9.80665;

/** Default number of trajectory samples for plotting. */
export const DEFAULT_TRAJECTORY_SAMPLES = 120;

/** Minimum samples to preserve curve shape on steep arcs. */
export const MIN_TRAJECTORY_SAMPLES = 24;

/** Maximum samples (guards against slider-driven over-sampling). */
export const MAX_TRAJECTORY_SAMPLES = 512;

/** Epsilon for numeric comparisons (m, m/s, s). */
export const NUMERIC_EPSILON = 1e-9;

/**
 * Drag model identifiers for future air-resistance integration.
 * @readonly
 * @enum {string}
 */
export const DragModel = Object.freeze({
  NONE: 'none',
  LINEAR: 'linear',
  QUADRATIC: 'quadratic',
});
