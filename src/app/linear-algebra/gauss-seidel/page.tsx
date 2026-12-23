"use client";

import "../../globals.css";
import { IterativeSolverPage } from "../../../components/LinearSystem";
import { Iteration, assertDiagonal, iterate, splitSystem } from "../../../lib/linear";

function seidel(matrix: number[][], x0: number[], es: number): Iteration[] {
  const { n, A, B } = splitSystem(matrix);
  assertDiagonal(A);

  return iterate(x0, es, (xOld) => {
    // Unlike Jacobi, each new value is used right away.
    const xNew = xOld.slice();
    for (let i = 0; i < n; i++) {
      let sum = B[i];
      for (let j = 0; j < n; j++) {
        if (i !== j) {
          sum -= A[i][j] * xNew[j];
        }
      }
      xNew[i] = sum / A[i][i];
    }
    return xNew;
  });
}

export default function Page() {
  return <IterativeSolverPage title="Gauss-Seidel Iteration Method" solve={seidel} />;
}
