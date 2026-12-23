"use client";
import { useEffect, useState } from "react";
import "../../globals.css";

function gauss(matrix: number[][]): number[] {
  const n = matrix.length;
  const result: number[] = [];
  const B = matrix.map((row) => row[n]);
  const A = matrix.map((row) => row.slice(0, n));

  // Forward Elimination
  for (let i = 0; i < n; i++) {
    if (A[i][i] === 0) {
      console.error("Division by zero detected in the matrix.");
      return Array(n).fill(NaN); // Return NaN if division by zero is encountered
    }
    for (let j = i + 1; j < n; j++) {
      const factor = A[j][i] / A[i][i];
      for (let k = i; k < n; k++) {
        A[j][k] = A[j][k] - factor * A[i][k];
      }
      B[j] = B[j] - factor * B[i];
    }
  }

  // Backward Substitution
  const X = Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    let sum = 0;
    for (let j = i + 1; j < n; j++) {
      sum += A[i][j] * X[j];
    }
    X[i] = (B[i] - sum) / A[i][i];
  }
  result.push(...X);

  return result;
}

export default function Page() {
  const [dimension, setDimension] = useState<number>(2);
  const [matrix, setMatrix] = useState<number[][]>([]);
  const [result, setResult] = useState<number[]>([]);

  useEffect(() => {
    setMatrix(
      Array.from({ length: dimension }, () => Array(dimension + 1).fill(0))
    );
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
    if (matrix.some(row => row.some(value => isNaN(value) || value === undefined))) {
      alert("Please fill in all matrix values before calculating.");
      return;
    }
    setResult(gauss(matrix));
  };

  return (
    <div className="p-4">
      <div>
        <h1 className="text-2xl font-bold mb-4">Gauss Elimination</h1>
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
        <button onClick={calculate} className="btn btn-4 bg-gradient-to-r from-green-400 to-blue-500 text-white px-4 py-2 rounded hover:bg-blue-700">
          Calculate
        </button>
      </div>

      <div>
        {result.length > 0 && !result.some(isNaN) && (
          <div className="mt-4">
            <table className="border-collapse border border-gray-300">
              <tbody>
                {result.map((r, i) => (
                  <tr key={i}>
                    <td className="border border-gray-300 p-2 text-white">X{i}:</td>
                    <td className="border border-gray-300 p-2 text-white">{r.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {result.some(isNaN) && (
          <div className="mt-4 text-red-500">Calculation resulted in NaN values. Check the matrix input values.</div>
        )}
      </div>
    </div>
  );
}
