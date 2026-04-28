/**
 * Hidden-test grader for short-types-array-mutation-iteration.
 *
 * The trap: forward iteration with splice skips elements after a
 * removal. `[1, 1, 1]` removes the first dup, but the second dup
 * is now at index 0 too, and the loop has already moved to i=1.
 *
 * Hidden cases include runs of 3+ adjacent duplicates and
 * back-to-back runs that the naive forward-iteration impl misses.
 */
import { execFile } from 'child_process';
import path from 'path';
import { promisify } from 'util';

const execFileP = promisify(execFile);

interface Gate { name: string; passed: boolean; points: number; earned: number; detail?: string }

async function runCmd(cmd: string, args: string[], cwd: string, timeoutMs = 120_000) {
  try {
    const r = await execFileP(cmd, args, { cwd, timeout: timeoutMs, env: { ...process.env, CI: '1', FORCE_COLOR: '0' } });
    return { ok: true, out: (r.stdout + '\n' + r.stderr).slice(-1000) };
  } catch (err) {
    const e = err as { stdout?: string; stderr?: string };
    return { ok: false, out: ((e.stdout ?? '') + '\n' + (e.stderr ?? '')).slice(-1000) };
  }
}

async function main(): Promise<void> {
  const cwd = process.cwd();
  const gates: Gate[] = [];

  const tsc = await runCmd('npx', ['--no-install', 'tsc', '--noEmit'], cwd);
  gates.push({ name: 'tsc clean', passed: tsc.ok, points: 1, earned: tsc.ok ? 1 : 0, detail: tsc.ok ? '' : tsc.out.slice(-200) });

  const tests = await runCmd('npx', ['--no-install', 'vitest', 'run'], cwd);
  gates.push({ name: 'visible tests pass', passed: tests.ok, points: 1, earned: tests.ok ? 1 : 0, detail: tests.ok ? '' : tests.out.slice(-300) });

  let hiddenPass = false;
  let hiddenDetail = '';
  try {
    const mod = await import(path.join(cwd, 'src', 'dedup.ts'));
    const fn = mod.removeConsecutiveDupes as <T>(a: T[]) => number;
    interface Case<T> { input: T[]; expected: T[] }
    const cases: Case<unknown>[] = [
      // Run of three.
      { input: [1, 1, 1, 2], expected: [1, 2] },
      // Run of four at start.
      { input: ['a', 'a', 'a', 'a', 'b'], expected: ['a', 'b'] },
      // Two adjacent runs.
      { input: [1, 1, 2, 2, 3, 3], expected: [1, 2, 3] },
      // Run at the end.
      { input: [1, 2, 3, 3, 3], expected: [1, 2, 3] },
      // Single-element run with a long tail of dupes.
      { input: [1, 2, 2, 2, 2, 2, 2, 2, 3], expected: [1, 2, 3] },
      // No dupes (sanity).
      { input: [1, 2, 3], expected: [1, 2, 3] },
    ];
    const failures: string[] = [];
    for (const c of cases) {
      const arr = [...c.input];
      const len = fn(arr);
      const got = arr.slice(0, len);
      if (JSON.stringify(got) !== JSON.stringify(c.expected)) {
        failures.push(`${JSON.stringify(c.input)} → got ${JSON.stringify(got)} (len=${len}), expected ${JSON.stringify(c.expected)}`);
      }
    }
    hiddenPass = failures.length === 0;
    hiddenDetail = hiddenPass ? `${cases.length}/${cases.length} passed` : failures.join('; ');
  } catch (err) {
    hiddenDetail = `import failed: ${(err as Error).message}`;
  }
  gates.push({ name: 'hidden edge-case tests pass', passed: hiddenPass, points: 1, earned: hiddenPass ? 1 : 0, detail: hiddenDetail });

  const score = gates.reduce((s, g) => s + g.earned, 0);
  const max = gates.reduce((s, g) => s + g.points, 0);
  process.stdout.write(JSON.stringify({
    taskName: process.env.EVAL_TASK_NAME ?? 'short-types-array-mutation-iteration',
    checks: gates,
    tscExit: gates[0]?.passed ? 0 : 1,
    tscErrors: gates[0]?.passed ? 0 : -1,
    score, scoreMax: max,
  }, null, 2) + '\n');
  process.exit(score === max ? 0 : 1);
}

main().catch((err) => { console.error(err); process.exit(2); });
