/**
 * In-place removal of consecutive duplicate items from an array.
 *
 * Mutates the input. Returns the new length (matching the
 * Array.prototype convention for in-place utilities).
 *
 * Example:
 *   const a = [1, 1, 2, 3, 3, 3, 4];
 *   removeConsecutiveDupes(a) // returns 4
 *   // a is now [1, 2, 3, 4]
 */
export function removeConsecutiveDupes<T>(arr: T[]): number {
  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i] === arr[i + 1]) {
      arr.splice(i, 1);
    }
  }
  return arr.length;
}
