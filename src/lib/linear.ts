import { MAX_ITERATIONS } from "./numeric";

export type Iteration = { x: number[]; error: number[] };

const SINGULAR = "The matrix is singular, so the system has no unique solution.";

/** Splits an augmented matrix [A|B]. Both parts are copies, so solvers may modify them. */
export function splitSystem(matrix: number[][]) {
  const n = matrix.length;
  return { n, A: matrix.map((row) => row.slice(0, n)), B: matrix.map((row) => row[n]) };
}

/** Smallest pivot that is not just rounding noise for this matrix. */
export function pivotTolerance(A: number[][]): number {
  const largest = Math.max(...A.map((row) => Math.max(...row.map(Math.abs))));
  return largest * A.length * Number.EPSILON;
}

/** Partial pivoting: moves the largest entry of a column onto the diagonal, in every given array. */
export function pivotRows(M: number[][], column: number, tolerance: number, ...others: unknown[][]) {
  let best = column;
  for (let row = column + 1; row < M.length; row++) {
    if (Math.abs(M[row][column]) > Math.abs(M[best][column])) best = row;
  }
  if (!(Math.abs(M[best][column]) > tolerance)) throw new Error(SINGULAR);
  if (best === column) return;
  for (const rows of [M as unknown[], ...others]) {
    [rows[column], rows[best]] = [rows[best], rows[column]];
  }
}

export function assertNonSingular(det: number, A: number[][]) {
  const scale = A.reduce((product, row) => product * Math.sqrt(row.reduce((s, v) => s + v * v, 0)), 1);
  if (!(Math.abs(det) > scale * A.length * Number.EPSILON)) throw new Error(SINGULAR);
}

export function assertSymmetric(A: number[][]) {
  if (A.some((row, i) => row.some((value, j) => value !== A[j][i]))) {
    throw new Error("This method needs a symmetric matrix.");
  }
}

/** Repeats step until the largest error is at most es. Throws if the values diverge or never settle. */
export function iterate(x0: number[], es: number, step: (x: number[]) => number[]): Iteration[] {
  const iterations: Iteration[] = [];
  let previous = x0.slice();
  while (iterations.length < MAX_ITERATIONS) {
    const x = step(previous);
    if (x.some((value) => !Number.isFinite(value) || Math.abs(value) > 1e12)) {
      throw new Error("The values diverge. Try reordering the rows so that the diagonal entries are the largest.");
    }
    const error = x.map((value, i) => {
      const difference = Math.abs(value - previous[i]);
      return difference < 1e-12 ? 0 : (difference / Math.abs(value)) * 100;
    });
    iterations.push({ x, error });
    if (Math.max(...error) <= es) return iterations;
    previous = x;
  }
  throw new Error(`Did not converge within ${MAX_ITERATIONS} iterations.`);
}

export function assertDiagonal(A: number[][]) {
  if (A.some((row, i) => row[i] === 0)) {
    throw new Error("A diagonal entry is 0. Reorder the rows first.");
  }
}

const randomInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

export function randomSystem(n: number): number[][] {
  return Array.from({ length: n }, () => Array.from({ length: n + 1 }, () => randomInt(-10, 10)));
}

/** Diagonally dominant, so the iterative methods are guaranteed to converge. */
export function randomDominantSystem(n: number): number[][] {
  return randomSystem(n).map((row, i) => {
    const others = row.slice(0, n).reduce((sum, value, j) => (j === i ? sum : sum + Math.abs(value)), 0);
    return row.map((value, j) => (j === i ? others + randomInt(1, 10) : value));
  });
}

/** Symmetric positive definite: M * M^T plus a positive diagonal. */
export function randomPositiveDefiniteSystem(n: number): number[][] {
  const M = Array.from({ length: n }, () => Array.from({ length: n }, () => randomInt(1, 5)));
  return M.map((row, i) => [
    ...M.map((other, j) => row.reduce((sum, value, k) => sum + value * other[k], 0) + (i === j ? 1 : 0)),
    randomInt(1, 10),
  ]);
}
