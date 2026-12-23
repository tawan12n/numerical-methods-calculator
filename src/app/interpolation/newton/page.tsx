"use client";

import "../../globals.css";
import InterpolationPage, { Coordinate } from "../../../components/InterpolationPage";

function calDivDiff(data: Coordinate[]): number[][] {
  const n = data.length;
  const divDiff: number[][] = data.map((point) => [point.y, ...Array(n - 1).fill(0)]);

  for (let i = 1; i < n; i++) {
    for (let j = 0; j < n - i; j++) {
      divDiff[j][i] = (divDiff[j + 1][i - 1] - divDiff[j][i - 1]) / (data[j + i].x - data[j].x);
    }
  }

  return divDiff;
}

function newton(data: Coordinate[], x: number): number {
  const divDiff = calDivDiff(data);
  let result = 0;
  let product = 1;
  for (let i = 0; i < data.length; i++) {
    result += product * divDiff[0][i];
    product *= x - data[i].x;
  }
  return result;
}

export default function Page() {
  return <InterpolationPage title="Newton's Divided Difference" interpolate={newton} />;
}
