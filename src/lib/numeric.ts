import { evaluate } from "mathjs";

export type RootResult = { result: number[]; error: number[] };

export const MAX_ITERATIONS = 1000;

/** Evaluates an expression at x. Throws unless the value is a finite real number. */
export function evaluateAt(fx: string, x: number): number {
  const value: unknown = evaluate(fx, { x });
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new Error(`The function has no finite real value at x = ${x}.`);
  }
  return value;
}

/** Relative change in percent. No change counts as 0, even at x = 0. */
export function percentError(next: number, previous: number): number {
  const difference = Math.abs(next - previous);
  return difference === 0 ? 0 : (difference / Math.abs(next)) * 100;
}

/** The absolute check lets roots at 0 converge, where the relative error never shrinks. */
export function hasConverged(next: number, previous: number): boolean {
  return percentError(next, previous) < 0.00001 || Math.abs(next - previous) < 1e-12;
}

export function notConverged(): Error {
  return new Error(`Did not converge within ${MAX_ITERATIONS} iterations. Try different starting values.`);
}

export function assertBracket(fl: number, fr: number) {
  if (fl * fr > 0) {
    throw new Error("f(xl) and f(xr) must have opposite signs. There may be no root between xl and xr.");
  }
}

export function toNumber(text: string, label: string): number {
  if (text.trim() === "" || !Number.isFinite(Number(text))) {
    throw new Error(`Please enter a number for ${label}.`);
  }
  return Number(text);
}

export function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : "Something went wrong.";
}

export function formatNumber(value: number, digits = 6): string {
  if (!Number.isFinite(value)) return "-";
  const text = value.toFixed(digits);
  // Tiny negative rounding errors would otherwise show as -0.000000.
  return Number(text) === 0 ? (0).toFixed(digits) : text;
}

export type GraphPoint = { x: number; y: number | null };

/** Samples count + 1 evenly spaced points from a to b, leaving gaps where f(x) is undefined. */
export function sampleGraph(fx: string, a: number, b: number, count: number): GraphPoint[] {
  return Array.from({ length: count + 1 }, (_, i) => {
    const x = i === count ? b : a + (i * (b - a)) / count;
    try {
      return { x, y: evaluateAt(fx, x) };
    } catch {
      return { x, y: null };
    }
  });
}
