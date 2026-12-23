"use client";

import "../../globals.css";
import RootFindingPage from "../../../components/RootFindingPage";
import { MAX_ITERATIONS, RootResult, assertBracket, evaluateAt, hasConverged, notConverged, percentError } from "../../../lib/numeric";

function bisection(fx: string, xl: number, xr: number): RootResult {
  const result: number[] = [];
  const error: number[] = [];

  const fxl = evaluateAt(fx, xl);
  let fxr = evaluateAt(fx, xr);
  if (fxl === 0) return { result: [xl], error: [0] };
  if (fxr === 0) return { result: [xr], error: [0] };
  assertBracket(fxl, fxr);

  let xold = 0;
  for (let i = 0; i < MAX_ITERATIONS; i++) {
    const xm = (xl + xr) / 2;
    const fxm = evaluateAt(fx, xm);
    result.push(xm);
    error.push(percentError(xm, xold));

    if (fxm === 0 || (i > 0 && hasConverged(xm, xold))) return { result, error };

    if (fxm * fxr > 0) {
      xr = xm;
      fxr = fxm;
    } else {
      xl = xm;
    }
    xold = xm;
  }
  throw notConverged();
}

export default function Page() {
  return <RootFindingPage title="Bisection Method" method={bisection} inputs={["xl", "xr"]} columnLabel="XM" />;
}
