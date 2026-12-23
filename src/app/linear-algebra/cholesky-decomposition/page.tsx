"use client";

import "../../globals.css";
import { DirectSolverPage } from "../../../components/LinearSystem";
import { assertSymmetric, pivotTolerance, randomPositiveDefiniteSystem, splitSystem } from "../../../lib/linear";

function cholesky(matrix: number[][]): number[] {
  const { n, A, B } = splitSystem(matrix);
  assertSymmetric(A);
  const tolerance = pivotTolerance(A);
  const L: number[][] = A.map(() => Array(n).fill(0));

  for (let i = 0; i < n; i++) {
    let sum = 0;
    for (let j = 0; j < i; j++) {
      sum += L[i][j] * L[i][j];
    }
    const diagValue = A[i][i] - sum;
    if (diagValue <= tolerance) {
      throw new Error("This method needs a positive definite matrix.");
    }
    L[i][i] = Math.sqrt(diagValue);

    for (let j = i + 1; j < n; j++) {
      let sum = 0;
      for (let k = 0; k < i; k++) {
        sum += L[j][k] * L[i][k];
      }
      L[j][i] = (A[j][i] - sum) / L[i][i];
    }
  }

  // Forward Substitution
  const y: number[] = Array(n).fill(0);
  for (let i = 0; i < n; i++) {
    let sum = 0;
    for (let j = 0; j < i; j++) {
      sum += L[i][j] * y[j];
    }
    y[i] = (B[i] - sum) / L[i][i];
  }

  // Backward Substitution
  const x: number[] = Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    let sum = 0;
    for (let j = i + 1; j < n; j++) {
      sum += L[j][i] * x[j];
    }
    x[i] = (y[i] - sum) / L[i][i];
  }

  return x;
}

export default function Page() {
  return <DirectSolverPage title="Cholesky Decomposition" solve={cholesky} random={randomPositiveDefiniteSystem} />;
}
