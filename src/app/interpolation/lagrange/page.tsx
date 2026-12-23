"use client";

import "../../globals.css";
import InterpolationPage, { Coordinate } from "../../../components/InterpolationPage";

function lagrange(data: Coordinate[], x: number): number {
  let result = 0;
  for (let i = 0; i < data.length; i++) {
    let temp = 1;
    for (let j = 0; j < data.length; j++) {
      if (i !== j) {
        temp *= (x - data[j].x) / (data[i].x - data[j].x);
      }
    }
    result += temp * data[i].y;
  }
  return result;
}

export default function Page() {
  return <InterpolationPage title="Lagrange Interpolation" interpolate={lagrange} />;
}
