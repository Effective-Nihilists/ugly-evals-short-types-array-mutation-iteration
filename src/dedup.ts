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
  let i = 0;
  while (i < arr.length - 1) {
    if (arr[i] === arr[i + 1]) {
      arr.splice(i, 1);
    } else {
      i++;
    }
  }
  return arr.length;
}
