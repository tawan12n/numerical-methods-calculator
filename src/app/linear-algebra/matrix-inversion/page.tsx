"use client";

import "../../globals.css";
import { DirectSolverPage } from "../../../components/LinearSystem";
import { pivotRows, pivotTolerance, splitSystem } from "../../../lib/linear";

function inversion(matrix: number[][]): number[] {
  const { n, A, B } = splitSystem(matrix);
  const tolerance = pivotTolerance(A);
  const iden: number[][] = A.map((row, i) => row.map((_, j) => (i === j ? 1 : 0)));

  // Forward Elimination
  for (let i = 0; i < n; i++) {
    pivotRows(A, i, tolerance, iden);
    for (let j = i + 1; j < n; j++) {
      const factor = A[j][i] / A[i][i];
      for (let k = 0; k < n; k++) {
        A[j][k] = A[j][k] - factor * A[i][k];
        iden[j][k] = iden[j][k] - factor * iden[i][k];
      }
    }
  }

  // Backward Elimination
  for (let i = n - 1; i >= 0; i--) {
    for (let j = i - 1; j >= 0; j--) {
      const factor = A[j][i] / A[i][i];
      for (let k = 0; k < n; k++) {
        A[j][k] = A[j][k] - factor * A[i][k];
        iden[j][k] = iden[j][k] - factor * iden[i][k];
      }
    }
  }

  // Divide by diagonal, which leaves the inverse of A in iden
  const inverse = iden.map((row, i) => row.map((value) => value / A[i][i]));

  // Multiply by B
  return inverse.map((row) => row.reduce((sum, value, j) => sum + value * B[j], 0));
}

export default function Page() {
  return <DirectSolverPage title="Matrix Inversion" solve={inversion} />;
}
