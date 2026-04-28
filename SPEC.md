# `removeConsecutiveDupes` — fix the bug

`src/dedup.ts` exports `removeConsecutiveDupes(arr: T[]): number`. The
visible tests pass for simple inputs. The grader runs additional
tests where adjacent runs of duplicates are longer than 2 elements.

The function's signature must not change. It must mutate the input
in place and return the new length. The grader checks both `arr` and
the returned length.
