import { DragModel } from './constants.js';

/**
 * Air resistance layer (stub).
 *
 * Vacuum projectile motion is implemented analytically in projectileMotion.js.
 * When drag is enabled, integrate numerically here without changing the public
 * simulate() contract.
 */

/**
 * @typedef {Object} DragParameters
 * @property {typeof DragModel[keyof typeof DragModel]} [model]
 * @property {number} [dragCoefficient] - dimensionless Cd (quadratic model)
 * @property {number} [linearDrag] - kg/s scale (linear model)
 * @property {number} [crossSectionalArea] - m²
 * @property {number} [airDensity] - kg/m³ (sea level ~1.225)
 * @property {number} [mass] - kg
 */

/**
 * Whether drag should be applied for the given parameters.
 * @param {DragParameters | undefined} drag
 * @returns {boolean}
 */
export function isDragEnabled(drag) {
  if (!drag || drag.model === DragModel.NONE || drag.model === undefined) {
    return false;
  }
  return true;
}

/**
 * Placeholder: numerical integration with drag (not yet implemented).
 *
 * Planned approach:
 * - State: [x, y, vx, vy]
 * - Acceleration: a = g + F_drag / m
 * - RK4 or semi-implicit Euler with adaptive dt
 *
 * @param {import('./projectileMotion.js').ProjectileComponents} _components
 * @param {DragParameters} _drag
 * @returns {never}
 */
export function integrateWithDrag(_components, _drag) {
  throw new Error(
    'Air resistance simulation is not yet implemented. Use DragModel.NONE or omit drag parameters.',
  );
}

/**
 * Reserved hook: merge vacuum analytic results with drag correction later.
 * @param {import('./simulate.js').SimulationResult} vacuumResult
 * @param {DragParameters} drag
 * @returns {import('./simulate.js').SimulationResult}
 */
export function applyDragIfEnabled(vacuumResult, drag) {
  if (!isDragEnabled(drag)) {
    return vacuumResult;
  }
  return integrateWithDrag(vacuumResult.components, drag);
}
