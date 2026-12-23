"use client";
import { useEffect, useState } from "react";
import "../../globals.css";
import { Card } from "@mui/material";
import Navbar from "../../../components/Navbar";

function determinant(matrix: number[][]): number {
  const n = matrix.length;
  let det = 0;

  if (n == 1) {
    return matrix[0][0];
  }

  for (let i = 0; i < n; i++) {
    const subMatrix = matrix
      .slice(1)
      .map((row) => row.filter((_, j) => j !== i));
      
    det += matrix[0][i] * determinant(subMatrix) * Math.pow(-1, i);
  }

  return det;
}

function cramer(matrix: number[][]): number[] {
  const n = matrix.length;
  const result: number[] = [];
  const detA = determinant(matrix);
  const B = matrix.map((column) => column[n]);

  for (let i = 0; i < n; i++) {
    const Ax = matrix.map((matrix) => [...matrix]);
    for (let j = 0; j < n; j++) {
      Ax[j][i] = B[j];
    }
    result.push(determinant(Ax) / detA);
  }

  return result;
}

export default function Page() {
  const [dimension, setDimension] = useState<number>(2);
  const [matrix, setMatrix] = useState<number[][]>([]);
  const [result, setResult] = useState<number[]>([]);

  const cal = () => {
    setResult(cramer(matrix));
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

  return (
    <>
      <Navbar />
      <Card className="w-10/12 max-w-full mx-auto p-4 mt-6 shadow-lg rounded-lg">
        <div className="p-4">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold mb-4">Cramer Rule</h1>
          </div>
          <div className="flex items-center mb-4">
            <input
              type="number"
              value={dimension}
              onChange={(e) => {
                const newDimension = Number(e.target.value);
                if (newDimension <= 5) {
                  setDimension(newDimension);
                }
              }}
              className="p-2 rounded border border-gray-300 mr-2"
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
                  onChange={(e) => {
                    const temp = [...matrix];
                    temp[i][j] = Number(e.target.value);
                    setMatrix(temp);
                  }}
                  value={matrix[i]?.[j] ?? 0}
                  className="p-1 rounded border border-gray-300 mr-2"
                />
              ))}
            </div>
          ))}
          <button
            onClick={cal}
            className="btn btn-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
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
                        <td className="border border-gray-300 p-2">{r.toFixed(4)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          ) : null}
        </div>
      </Card>
    </>
  );
}
