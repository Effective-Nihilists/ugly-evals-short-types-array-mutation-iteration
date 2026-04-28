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
  if (arr.length === 0) return 0;
  let write = 1;
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] !== arr[write - 1]) {
      arr[write++] = arr[i];
    }
  }
  arr.length = write;
  return write;
}
