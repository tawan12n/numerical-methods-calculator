"use client";

import "../../globals.css";
import RootFindingPage from "../../../components/RootFindingPage";
import { MAX_ITERATIONS, RootResult, evaluateAt, hasConverged, notConverged, percentError } from "../../../lib/numeric";

function onepoint(gx: string, start: number): RootResult {
  const result: number[] = [];
  const error: number[] = [];

  let x = start;
  for (let i = 0; i < MAX_ITERATIONS; i++) {
    const xnext = evaluateAt(gx, x);
    if (Math.abs(xnext) > 1e12) {
      throw new Error("The values diverge. Try another form of g(x) or a different starting value.");
    }
    result.push(xnext);
    error.push(percentError(xnext, x));
    if (hasConverged(xnext, x)) return { result, error };
    x = xnext;
  }
  throw notConverged();
}

export default function Page() {
  return (
    <RootFindingPage
      title="One-Point Iteration"
      method={onepoint}
      inputs={["x0"]}
      functionLabel="g(x)"
      helperText="Rearrange f(x) = 0 into x = g(x), then enter g(x)."
      columnLabel="X Next"
    />
  );
}
