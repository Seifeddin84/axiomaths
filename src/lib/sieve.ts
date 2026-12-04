/**
 * Sieve of Eratosthenes as a list of events, for the animation in `SieveAnimation`.
 *
 * The whole run is computed up front (n ≤ 2000, a few thousand events): the animation only
 * replays it, so what is shown is always what the algorithm did. Pure and side-effect free,
 * so it can be checked against a direct primality test.
 */

export type SieveEvent =
  /** 1 is not prime: crossed out first. */
  | { kind: 'one' }
  /** p was never crossed out, so it is prime; its multiples are crossed from p² on. */
  | { kind: 'prime'; p: number }
  /** v = p·k is crossed out (fresh = false: it already was, by `by`). */
  | { kind: 'cross'; v: number; p: number; fresh: boolean; by: number }
  /**
   * End of the pass of p. `columns` lists the columns (named by the number in the first row)
   * that still hold an uncrossed number greater than p, when that set has just shrunk;
   * null otherwise. `coprime` is true when this set is exactly the columns c with gcd(c, cols) = 1.
   */
  | { kind: 'passEnd'; p: number; columns: number[] | null; coprime: boolean }
  /** p is the next uncrossed number and p² > n: every number still uncrossed is prime. */
  | { kind: 'stop'; p: number }
  /** v is circled at the end (p² > n). */
  | { kind: 'reveal'; v: number }
  | { kind: 'done'; count: number };

export const SIEVE_MIN_N = 10;
export const SIEVE_MAX_N = 2000;

export const clampN = (n: number) =>
  Math.min(SIEVE_MAX_N, Math.max(SIEVE_MIN_N, Math.round(Number.isFinite(n) ? n : 100)));

/** Column (1…cols) of v in a grid that starts at 1 in the top-left cell. */
export const columnOf = (v: number, cols: number) => ((v - 1) % cols) + 1;

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

const largestPrimeFactor = (m: number) => {
  let largest = 1;
  for (let d = 2; d * d <= m; d++) while (m % d === 0) { largest = d; m /= d; }
  return m > 1 ? Math.max(largest, m) : largest;
};

export function sieveEvents(nRaw: number, cols: number): SieveEvent[] {
  const n = clampN(nRaw);
  const crossedBy = new Int32Array(n + 1); // 0 = not crossed, else the prime that crossed it first
  const events: SieveEvent[] = [{ kind: 'one' }];
  const coprimeCols = new Set<number>();
  for (let c = 1; c <= cols; c++) if (gcd(c % cols, cols) === 1) coprimeCols.add(c);

  // columns holding an uncrossed number > p
  const liveColumns = (p: number) => {
    const s = new Set<number>();
    for (let v = p + 1; v <= n; v++) if (!crossedBy[v]) s.add(columnOf(v, cols));
    return s;
  };
  let prevSize = liveColumns(1).size;
  let count = 0;

  for (let p = 2; p <= n; p++) {
    if (crossedBy[p]) continue;
    if (p * p > n) {
      events.push({ kind: 'stop', p });
      for (let v = p; v <= n; v++) {
        if (!crossedBy[v]) {
          events.push({ kind: 'reveal', v });
          count++;
        }
      }
      break;
    }
    events.push({ kind: 'prime', p });
    count++;
    for (let m = p * p; m <= n; m += p) {
      const fresh = crossedBy[m] === 0;
      if (fresh) crossedBy[m] = p;
      events.push({ kind: 'cross', v: m, p, fresh, by: crossedBy[m] });
    }
    const live = liveColumns(p);
    if (live.size < prevSize) {
      const columns = [...live].sort((a, b) => a - b);
      // the "why" (a prime > p shares no factor with cols) only holds once every prime factor of cols is sieved
      const coprime =
        p >= largestPrimeFactor(cols) &&
        columns.length === coprimeCols.size &&
        columns.every(c => coprimeCols.has(c));
      events.push({ kind: 'passEnd', p, columns, coprime });
      prevSize = live.size;
    } else {
      events.push({ kind: 'passEnd', p, columns: null, coprime: false });
    }
  }
  events.push({ kind: 'done', count });
  return events;
}
