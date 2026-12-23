"use client";

import "../../globals.css";
import { DirectSolverPage } from "../../../components/LinearSystem";
import { pivotRows, pivotTolerance, splitSystem } from "../../../lib/linear";

function gaussjordan(matrix: number[][]): number[] {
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

  // Backward Elimination
  for (let i = n - 1; i >= 0; i--) {
    for (let j = i - 1; j >= 0; j--) {
      const factor = A[j][i] / A[i][i];
      for (let k = i; k < n; k++) {
        A[j][k] = A[j][k] - factor * A[i][k];
      }
      B[j] = B[j] - factor * B[i];
    }
  }

  // Normalize to 1
  return B.map((value, i) => value / A[i][i]);
}

export default function Page() {
  return <DirectSolverPage title="Gauss Jordan Method" solve={gaussjordan} />;
}
