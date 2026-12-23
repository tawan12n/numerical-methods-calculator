"use client";

import "../../globals.css";
import { IterativeSolverPage } from "../../../components/LinearSystem";
import { Iteration, assertDiagonal, iterate, splitSystem } from "../../../lib/linear";

function jacobi(matrix: number[][], x0: number[], es: number): Iteration[] {
  const { n, A, B } = splitSystem(matrix);
  assertDiagonal(A);

  return iterate(x0, es, (xOld) =>
    xOld.map((_, i) => {
      let sum = B[i];
      for (let j = 0; j < n; j++) {
        if (i !== j) {
          sum -= A[i][j] * xOld[j];
        }
      }
      return sum / A[i][i];
    })
  );
}

export default function Page() {
  return <IterativeSolverPage title="Jacobi Iteration Method" solve={jacobi} />;
}
