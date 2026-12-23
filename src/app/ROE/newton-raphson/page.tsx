"use client";

import "../../globals.css";
import RootFindingPage from "../../../components/RootFindingPage";
import { derivative } from "mathjs";
import { MAX_ITERATIONS, RootResult, evaluateAt, hasConverged, notConverged, percentError } from "../../../lib/numeric";

function Newton(fx: string, start: number): RootResult {
  const result: number[] = [];
  const error: number[] = [];
  const dfx = derivative(fx, "x").toString();

  let x = start;
  for (let i = 0; i < MAX_ITERATIONS; i++) {
    const y = evaluateAt(fx, x);
    if (y === 0) {
      // x is already the root, so the slope is not needed.
      if (result.length === 0) return { result: [x], error: [0] };
      return { result, error };
    }
    const slope = evaluateAt(dfx, x);
    if (slope === 0) throw new Error(`f'(x) is 0 at x = ${x}. Try a different starting value.`);

    const xnext = x - y / slope;
    result.push(xnext);
    error.push(percentError(xnext, x));
    if (hasConverged(xnext, x)) return { result, error };
    x = xnext;
  }
  throw notConverged();
}

export default function Page() {
  return <RootFindingPage title="Newton Raphson" method={Newton} inputs={["x0 (start)"]} columnLabel="X Next" />;
}
