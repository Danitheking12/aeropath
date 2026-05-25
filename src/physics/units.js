import { degToRad, radToDeg } from './math.js';

/**
 * Supported physical units for AeroPath inputs and display.
 * Internal simulation always uses SI: meters, m/s, seconds, radians.
 */

/** @readonly */
export const SpeedUnit = Object.freeze({
  METERS_PER_SECOND: 'm/s',
  KILOMETERS_PER_HOUR: 'km/h',
  MILES_PER_HOUR: 'mph',
});

/** @readonly */
export const LengthUnit = Object.freeze({
  METERS: 'm',
  FEET: 'ft',
});

/** @readonly */
export const AngleUnit = Object.freeze({
  DEGREES: 'deg',
  RADIANS: 'rad',
});

const MPS_PER_KMH = 1 / 3.6;
const MPS_PER_MPH = 0.44704;
const METERS_PER_FOOT = 0.3048;

/**
 * Convert speed to m/s.
 * @param {number} value
 * @param {typeof SpeedUnit[keyof typeof SpeedUnit]} fromUnit
 * @returns {number}
 */
export function speedToMetersPerSecond(value, fromUnit) {
  switch (fromUnit) {
    case SpeedUnit.METERS_PER_SECOND:
      return value;
    case SpeedUnit.KILOMETERS_PER_HOUR:
      return value * MPS_PER_KMH;
    case SpeedUnit.MILES_PER_HOUR:
      return value * MPS_PER_MPH;
    default:
      throw new Error(`Unsupported speed unit: ${fromUnit}`);
  }
}

/**
 * Convert m/s to a display speed unit.
 * @param {number} metersPerSecond
 * @param {typeof SpeedUnit[keyof typeof SpeedUnit]} toUnit
 * @returns {number}
 */
export function speedFromMetersPerSecond(metersPerSecond, toUnit) {
  switch (toUnit) {
    case SpeedUnit.METERS_PER_SECOND:
      return metersPerSecond;
    case SpeedUnit.KILOMETERS_PER_HOUR:
      return metersPerSecond / MPS_PER_KMH;
    case SpeedUnit.MILES_PER_HOUR:
      return metersPerSecond / MPS_PER_MPH;
    default:
      throw new Error(`Unsupported speed unit: ${toUnit}`);
  }
}

/**
 * Convert length to meters.
 * @param {number} value
 * @param {typeof LengthUnit[keyof typeof LengthUnit]} fromUnit
 * @returns {number}
 */
export function lengthToMeters(value, fromUnit) {
  switch (fromUnit) {
    case LengthUnit.METERS:
      return value;
    case LengthUnit.FEET:
      return value * METERS_PER_FOOT;
    default:
      throw new Error(`Unsupported length unit: ${fromUnit}`);
  }
}

/**
 * Convert meters to a display length unit.
 * @param {number} meters
 * @param {typeof LengthUnit[keyof typeof LengthUnit]} toUnit
 * @returns {number}
 */
export function lengthFromMeters(meters, toUnit) {
  switch (toUnit) {
    case LengthUnit.METERS:
      return meters;
    case LengthUnit.FEET:
      return meters / METERS_PER_FOOT;
    default:
      throw new Error(`Unsupported length unit: ${toUnit}`);
  }
}

/**
 * Normalize launch angle to radians for the engine.
 * @param {number} value
 * @param {typeof AngleUnit[keyof typeof AngleUnit]} fromUnit
 * @returns {number}
 */
export function angleToRadians(value, fromUnit) {
  return fromUnit === AngleUnit.RADIANS ? value : degToRad(value);
}

/**
 * Convert radians to a display angle unit.
 * @param {number} radians
 * @param {typeof AngleUnit[keyof typeof AngleUnit]} toUnit
 * @returns {number}
 */
export function angleFromRadians(radians, toUnit) {
  return toUnit === AngleUnit.RADIANS ? radians : radToDeg(radians);
}

/**
 * Normalize user-facing inputs into SI simulation parameters.
 * Ideal for React sliders that bind to mph, feet, or degrees.
 *
 * @param {{
 *   initialVelocity: number,
 *   launchAngle: number,
 *   launchHeight?: number,
 *   gravity?: number,
 *   velocityUnit?: string,
 *   angleUnit?: string,
 *   lengthUnit?: string,
 * }} raw
 * @returns {{
 *   initialVelocity: number,
 *   launchAngleRad: number,
 *   launchHeight: number,
 *   gravity: number,
 * }}
 */
export function normalizeSimulationInputs(raw) {
  const velocityUnit = raw.velocityUnit ?? SpeedUnit.METERS_PER_SECOND;
  const angleUnit = raw.angleUnit ?? AngleUnit.DEGREES;
  const lengthUnit = raw.lengthUnit ?? LengthUnit.METERS;

  return {
    initialVelocity: speedToMetersPerSecond(raw.initialVelocity, velocityUnit),
    launchAngleRad: angleToRadians(raw.launchAngle, angleUnit),
    launchHeight: lengthToMeters(raw.launchHeight ?? 0, lengthUnit),
    gravity: raw.gravity ?? 9.80665,
  };
}
