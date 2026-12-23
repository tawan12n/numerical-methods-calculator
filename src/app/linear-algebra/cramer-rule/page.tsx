"use client";

import "../../globals.css";
import { DirectSolverPage } from "../../../components/LinearSystem";
import { assertNonSingular, splitSystem } from "../../../lib/linear";

function determinant(matrix: number[][]): number {
  const n = matrix.length;
  let det = 0;

  if (n == 1) {
    return matrix[0][0];
  }

  for (let i = 0; i < n; i++) {
    const subMatrix = matrix.slice(1).map((row) => row.filter((_, j) => j !== i));
    det += matrix[0][i] * determinant(subMatrix) * Math.pow(-1, i);
  }

  return det;
}

function cramer(matrix: number[][]): number[] {
  const { n, A, B } = splitSystem(matrix);
  const detA = determinant(A);
  assertNonSingular(detA, A);

  const result: number[] = [];
  for (let i = 0; i < n; i++) {
    const Ax = A.map((row, j) => row.map((value, k) => (k === i ? B[j] : value)));
    result.push(determinant(Ax) / detA);
  }
  return result;
}

export default function Page() {
  // Expanding determinants gets slow quickly, so the size stays small.
  return <DirectSolverPage title="Cramer's Rule" solve={cramer} maxDimension={5} />;
}
