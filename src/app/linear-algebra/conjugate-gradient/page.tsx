"use client";

import "../../globals.css";
import { IterativeSolverPage } from "../../../components/LinearSystem";
import { Iteration, assertSymmetric, randomPositiveDefiniteSystem, splitSystem } from "../../../lib/linear";
import { MAX_ITERATIONS } from "../../../lib/numeric";

const dot = (a: number[], b: number[]) => a.reduce((sum, value, i) => sum + value * b[i], 0);
const multiply = (A: number[][], x: number[]) => A.map((row) => dot(row, x));

function conjugate(matrix: number[][], x0: number[], es: number): Iteration[] {
  const { A, B } = splitSystem(matrix);
  assertSymmetric(A);

  let X = x0.slice();
  // {R} = [A]{X} - {B}
  let R = multiply(A, X).map((value, i) => value - B[i]);
  let D = R.map((value) => -value);

  const iterations: Iteration[] = [];
  const save = () => {
    const residual = Math.sqrt(dot(R, R));
    iterations.push({ x: X, error: X.map(() => residual) });
    return residual <= es;
  };

  // The initial guess may already be the answer.
  if (Math.sqrt(dot(R, R)) <= es) {
    save();
    return iterations;
  }

  while (iterations.length < MAX_ITERATIONS) {
    const AD = multiply(A, D);
    const DAD = dot(D, AD);
    if (!(DAD > 0)) throw new Error("This method needs a positive definite matrix.");

    // lambda = -([D]k * {R}k) / ([D]k * [A] * {D}k)
    const lambda = -dot(D, R) / DAD;

    // {X}k+1 = {X}k + lambda * {D}k
    X = X.map((value, i) => value + lambda * D[i]);
    R = multiply(A, X).map((value, i) => value - B[i]);
    if (save()) return iterations;

    // alpha = ([R]k+1 * [A] * {D}k) / ([D]k * [A] * {D}k)
    const alpha = dot(R, AD) / DAD;
    D = R.map((value, i) => -value + alpha * D[i]);
  }
  throw new Error(`Did not converge within ${MAX_ITERATIONS} iterations.`);
}

export default function Page() {
  return (
    <IterativeSolverPage
      title="Conjugate Gradient Method"
      solve={conjugate}
      random={randomPositiveDefiniteSystem}
      toleranceLabel="Stop when the residual is at most"
      errorLabel="Residual"
    />
  );
}
