"use client";
import { useEffect, useState } from "react";
import "../../globals.css";

function LU(matrix: number[][]): number[] {
  const n = matrix.length;
  const result: number[] = [];
  const A = matrix.map((matrix) => matrix.slice(0, n));
  const B = matrix.map((column) => column[n]);
  const L: number[][] = new Array(n).fill(0).map(() => new Array(n).fill(0));
  const U: number[][] = new Array(n).fill(0).map(() => new Array(n).fill(0));

  for (let i = 0; i < n; i++) {
    // Lower Triangular
    for (let j = i; j < n; j++) {
      let sum = 0;
      for (let k = 0; k < i; k++) {
        sum += L[j][k] * U[k][i];
      }
      L[j][i] = A[j][i] - sum;
    }

    // Upper Triangular
    for (let j = i; j < n; j++) {
      if (i == j) {
        U[i][i] = 1;
      } else {
        let sum = 0;
        for (let k = 0; k < i; k++) {
          sum += L[i][k] * U[k][j];
        }
        U[i][j] = (A[i][j] - sum) / L[i][i];
      }
    }
  }

  // Forward Substitution
  const Y: number[] = new Array(n).fill(0);
  for (let i = 0; i < n; i++) {
    let f_sum = 0;
    for (let j = 0; j < i; j++) {
      f_sum += L[i][j] * Y[j];
    }
    Y[i] = (B[i] - f_sum) / L[i][i];
  }

  // Backward Substitution
  const X: number[] = new Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    let b_sum = 0;
    for (let j = i + 1; j < n; j++) {
      b_sum += U[i][j] * X[j];
    }
    X[i] = (Y[i] - b_sum) / U[i][i];
  }
  result.push(...X);

  return result;
}

export default function Page() {
  const [dimension, setDimension] = useState<number>(2);
  const [matrix, setMatrix] = useState<number[][]>([]);
  const [result, setResult] = useState<number[]>([]);

  useEffect(() => {
    setMatrix(Array.from({ length: dimension }, () => Array(dimension + 1).fill(0)));
  }, [dimension]);

  const handleMatrixChange = (i: number, j: number, value: number) => {
    setMatrix((prevMatrix) => {
      const newMatrix = prevMatrix.map((row) => [...row]);
      newMatrix[i][j] = value;
      return newMatrix;
    });
  };

  const randomTestCase = () => {
    const randomMatrix = Array.from({ length: dimension }, () =>
      Array.from({ length: dimension + 1 }, () => Math.floor(Math.random() * 20 - 10)) // ค่าสุ่มระหว่าง -10 ถึง 10
    );
    setMatrix(randomMatrix);
  };

  const calculate = () => {
    setResult(LU(matrix));
  };

  return (
    <div className="p-4">
      <div>
        <h1 className="text-2xl font-bold mb-4">LU Decomposition</h1>
        <div className="flex items-center mb-4">
          <input
            type="number"
            value={dimension}
            min="2"
            onChange={(e) => setDimension(Math.max(2, Number(e.target.value)))}
            className="p-2 rounded border border-gray-300 mr-2 text-black"
          />
          <button
            onClick={randomTestCase}
            className="ml-2 px-3 py-1 text-sm bg-green-500 text-white rounded hover:bg-green-700"
          >
            Random Test Case
          </button>
        </div>

        <h2 className="text-2xl mb-4">Matrix</h2>
        {Array.from({ length: dimension }, (_, i) => (
          <div key={i} className="mb-4">
            {Array.from({ length: dimension + 1 }, (_, j) => (
              <input
                type="number"
                key={j}
                value={matrix[i]?.[j] ?? 0}
                onChange={(e) => handleMatrixChange(i, j, Number(e.target.value))}
                className="p-2 rounded border border-gray-300 mr-2 text-black"
              />
            ))}
          </div>
        ))}
        <button
          onClick={calculate}
          className="btn btn-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Calculate
        </button>
      </div>

      <div>
        {result.length > 0 && (
          <div className="mt-4">
            <table className="border-collapse border border-gray-300">
              <tbody>
                {result.map((r, i) => (
                  <tr key={i}>
                    <td className="border border-gray-300 p-2">X{i}:</td>
                    <td className="border border-gray-300 p-2 text-white">{r.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
