"use client";

import { derivative } from "mathjs";
import { useState } from "react";
import { TextField } from "@mui/material";
import "../globals.css";
import MethodCard from "../../components/MethodCard";
import { errorMessage, evaluateAt, formatNumber, percentError, toNumber } from "../../lib/numeric";

type Answer = { x: number; exact: number; rows: { name: string; value: number; error: number }[] };

function Differentiation(fx: string, x: number, h: number): Answer {
  if (h === 0) throw new Error("h must not be 0.");

  const exact = evaluateAt(derivative(fx, "x").toString(), x);
  const previous = evaluateAt(fx, x - h);
  const current = evaluateAt(fx, x);
  const next = evaluateAt(fx, x + h);

  const row = (name: string, value: number) => ({ name, value, error: percentError(exact, value) });
  return {
    x,
    exact,
    rows: [
      row("Forward", (next - current) / h),
      row("Backward", (current - previous) / h),
      row("Central", (next - previous) / (2 * h)),
    ],
  };
}

export default function Page() {
  const [fx, setFx] = useState("");
  const [x, setX] = useState("");
  const [h, setH] = useState("");
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [message, setMessage] = useState("");

  const calculate = () => {
    setAnswer(null);
    setMessage("");
    try {
      if (!fx.trim()) throw new Error("Please enter f(x).");
      setAnswer(Differentiation(fx, toNumber(x, "x"), toNumber(h, "h")));
    } catch (error) {
      setMessage(errorMessage(error));
    }
  };

  return (
    <MethodCard title="First Divided Difference" message={message}>
      <div className="flex flex-wrap">
        <TextField label="f(x)" required value={fx} onChange={(e) => setFx(e.target.value)} className="w-full" />
        <TextField label="x" type="number" inputProps={{ step: "any" }} required value={x} onChange={(e) => setX(e.target.value)} className="w-36 mr-4 mt-4" />
        <TextField label="h" type="number" inputProps={{ step: "any" }} required value={h} onChange={(e) => setH(e.target.value)} className="w-36 mr-4 mt-4" />
        <button onClick={calculate} className="btn btn-4 w-36 mt-4 bg-blue-500 text-white p-2 rounded">
          Calculate
        </button>
      </div>

      {answer ? (
        <>
          <p className="text-xl font-bold mb-4 mt-4">
            Exact value of f&apos;({answer.x}): {formatNumber(answer.exact)}
          </p>
          <table className="table-auto">
            <thead>
              <tr>
                <th className="px-4 py-2">Method</th>
                <th className="px-4 py-2">f&apos;({answer.x})</th>
                <th className="px-4 py-2">True error (%)</th>
              </tr>
            </thead>
            <tbody>
              {answer.rows.map((row) => (
                <tr key={row.name}>
                  <td className="border px-4 py-2">{row.name}</td>
                  <td className="border px-4 py-2">{formatNumber(row.value)}</td>
                  <td className="border px-4 py-2">{formatNumber(row.error)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      ) : null}
    </MethodCard>
  );
}
