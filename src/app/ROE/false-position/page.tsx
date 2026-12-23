"use client";

import "../../globals.css";
import RootFindingPage from "../../../components/RootFindingPage";
import { MAX_ITERATIONS, RootResult, assertBracket, evaluateAt, hasConverged, notConverged, percentError } from "../../../lib/numeric";

function falseP(fx: string, xl: number, xr: number): RootResult {
  const result: number[] = [];
  const error: number[] = [];

  let fxl = evaluateAt(fx, xl);
  let fxr = evaluateAt(fx, xr);
  if (fxl === 0) return { result: [xl], error: [0] };
  if (fxr === 0) return { result: [xr], error: [0] };
  assertBracket(fxl, fxr);

  let xold = 0;
  for (let i = 0; i < MAX_ITERATIONS; i++) {
    const x1 = (xl * fxr - xr * fxl) / (fxr - fxl);
    const fx1 = evaluateAt(fx, x1);
    result.push(x1);
    error.push(percentError(x1, xold));

    if (fx1 === 0 || (i > 0 && hasConverged(x1, xold))) return { result, error };

    if (fx1 * fxr > 0) {
      xr = x1;
      fxr = fx1;
    } else {
      xl = x1;
      fxl = fx1;
    }
    xold = x1;
  }
  throw notConverged();
}

export default function Page() {
  return <RootFindingPage title="False Position" method={falseP} inputs={["xl", "xr"]} columnLabel="X1" graph />;
}
