"use client";

import "../../globals.css";
import RootFindingPage from "../../../components/RootFindingPage";
import { MAX_ITERATIONS, RootResult, evaluateAt, hasConverged, notConverged, percentError } from "../../../lib/numeric";

function Secant(fx: string, x0: number, x1: number): RootResult {
  const result: number[] = [];
  const error: number[] = [];

  for (let i = 0; i < MAX_ITERATIONS; i++) {
    const fx0 = evaluateAt(fx, x0);
    const fx1 = evaluateAt(fx, x1);
    if (fx1 === 0) {
      // x1 is already the root.
      if (result.length === 0) return { result: [x1], error: [0] };
      return { result, error };
    }
    if (fx0 === fx1) throw new Error("f(x0) and f(x1) are equal. Try different starting values.");

    const x2 = x1 - (fx1 * (x0 - x1)) / (fx0 - fx1);
    result.push(x2);
    error.push(percentError(x2, x1));
    if (hasConverged(x2, x1)) return { result, error };

    x0 = x1;
    x1 = x2;
  }
  throw notConverged();
}

export default function Page() {
  return <RootFindingPage title="Secant Method" method={Secant} inputs={["x0", "x1"]} columnLabel="X" />;
}
