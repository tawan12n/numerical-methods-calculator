"use client";

import "../../globals.css";
import { DirectSolverPage } from "../../../components/LinearSystem";
import { pivotRows, pivotTolerance, splitSystem } from "../../../lib/linear";

function LU(matrix: number[][]): number[] {
  const { n, A, B } = splitSystem(matrix);
  const tolerance = pivotTolerance(A);
  const L: number[][] = A.map(() => Array(n).fill(0));
  const U: number[][] = A.map(() => Array(n).fill(0));

  for (let i = 0; i < n; i++) {
    // Lower Triangular
    for (let j = i; j < n; j++) {
      let sum = 0;
      for (let k = 0; k < i; k++) {
        sum += L[j][k] * U[k][i];
      }
      L[j][i] = A[j][i] - sum;
    }
    pivotRows(L, i, tolerance, A, B);

    // Upper Triangular
    U[i][i] = 1;
    for (let j = i + 1; j < n; j++) {
      let sum = 0;
      for (let k = 0; k < i; k++) {
        sum += L[i][k] * U[k][j];
      }
      U[i][j] = (A[i][j] - sum) / L[i][i];
    }
  }

  // Forward Substitution
  const Y: number[] = Array(n).fill(0);
  for (let i = 0; i < n; i++) {
    let sum = 0;
    for (let j = 0; j < i; j++) {
      sum += L[i][j] * Y[j];
    }
    Y[i] = (B[i] - sum) / L[i][i];
  }

  // Backward Substitution
  const X: number[] = Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    let sum = 0;
    for (let j = i + 1; j < n; j++) {
      sum += U[i][j] * X[j];
    }
    X[i] = Y[i] - sum;
  }

  return X;
}

export default function Page() {
  return <DirectSolverPage title="LU Decomposition" solve={LU} />;
}
