/**
 * Encode a parameter value for use in Apollo 1.0 URLs.
 * Uses encodeURIComponent then additionally encodes ( and ) which
 * encodeURIComponent leaves unencoded but Apollo requires encoded.
 */
export function encodeParamValue(value: string): string {
  return encodeURIComponent(value)
    .replace(/\(/g, "%28")
    .replace(/\)/g, "%29");
}

/**
 * Format an employee range value for the URL.
 * - Bounded ranges like "101,200" → encoded as "101%2C200"
 * - Open-ended "10001" → stays as "10001" (no comma)
 */
export function formatEmployeeRange(rangeValue: string): string {
  // The value is already in the correct format: "min,max" or "min" for open-ended
  // encodeParamValue will handle encoding the comma to %2C
  return encodeParamValue(rangeValue);
}
