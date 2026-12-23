"use client";

import "../../globals.css";
import { DirectSolverPage } from "../../../components/LinearSystem";
import { pivotRows, pivotTolerance, splitSystem } from "../../../lib/linear";

function gauss(matrix: number[][]): number[] {
  const { n, A, B } = splitSystem(matrix);
  const tolerance = pivotTolerance(A);

  // Forward Elimination
  for (let i = 0; i < n; i++) {
    pivotRows(A, i, tolerance, B);
    for (let j = i + 1; j < n; j++) {
      const factor = A[j][i] / A[i][i];
      for (let k = i; k < n; k++) {
        A[j][k] = A[j][k] - factor * A[i][k];
      }
      B[j] = B[j] - factor * B[i];
    }
  }

  // Backward Substitution
  const X: number[] = Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    let sum = 0;
    for (let j = i + 1; j < n; j++) {
      sum += A[i][j] * X[j];
    }
    X[i] = (B[i] - sum) / A[i][i];
  }

  return X;
}

export default function Page() {
  return <DirectSolverPage title="Gauss Elimination" solve={gauss} />;
}
