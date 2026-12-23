"use client";
import { useEffect, useState } from "react";
import "../../globals.css";

function gaussjordan(matrix: number[][]): number[] {
  const n = matrix.length;
  const result: number[] = [];
  const B = matrix.map((column) => column[n]);
  const A = matrix.map((matrix) => matrix.slice(0, n));

  // Forward Elimination
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      const factor = A[j][i] / A[i][i];
      for (let k = i; k < n; k++) {
        A[j][k] = A[j][k] - factor * A[i][k];
      }
      B[j] = B[j] - factor * B[i];
    }
  }

  // Backward Elimination
  const X = Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    for (let j = i - 1; j >= 0; j--) {
      const factor = A[j][i] / A[i][i];
      for (let k = i; k < n; k++) {
        A[j][k] = A[j][k] - factor * A[i][k];
      }
      B[j] = B[j] - factor * B[i];
    }
  }

  // Normalize to 1
  for (let i = 0; i < n; i++) {
    const pivot = A[i][i];
    B[i] = B[i] / pivot;
    A[i][i] = A[i][i] / pivot;
  }
  result.push(...B);

  return result;
}

export default function Page() {
  const [dimension, setDimension] = useState<number>(2);
  const [matrix, setMatrix] = useState<number[][]>([]);
  const [result, setResult] = useState<number[]>([]);

  const cal = () => {
    setResult(gaussjordan(matrix));
  };

  const randomTestCase = () => {
    const randomMatrix = Array.from({ length: dimension }, () =>
      Array.from({ length: dimension + 1 }, () => Math.floor(Math.random() * 20 - 10)) // ค่าสุ่มระหว่าง -10 ถึง 10
    );
    setMatrix(randomMatrix);
  };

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

  return (
    <div className="p-4">
      <div>
        <h1 className="text-2xl font-bold mb-4">Gauss Jordan Method</h1>
        <div className="flex items-center">
          <input
            type="number"
            value={dimension}
            onChange={(e) => {
              setDimension(Number(e.target.value));
            }}
            className="p-2 rounded border border-gray-300 mr-2 text-black"
          />
          <button onClick={randomTestCase} className="ml-2 px-3 py-1 text-sm bg-green-500 text-white rounded hover:bg-green-700">
            Random Test Case
          </button>
        </div>

        <h2 className="text-2xl mb-4 mt-4">Matrix</h2>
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
        <button onClick={cal} className="btn btn-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-700">
          Calculate
        </button>
      </div>

      <div>
        {result.length > 1 ? (
          <>
            <div className="mt-4">
              <table className="border-collapse border border-gray-300">
                <tbody>
                  {result.map((r, i) => (
                    <tr key={i}>
                      <td className="border border-gray-300 p-2">X{i}:</td>
                      <td className="border border-gray-300 p-2 text-white">{r.toFixed(4)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}
