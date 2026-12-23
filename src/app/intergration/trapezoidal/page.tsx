"use client";

import axios from "axios";
import { useState } from "react";
import { TextField } from "@mui/material";
import "../../globals.css";
import MethodCard from "../../../components/MethodCard";
import FunctionPlot from "../../../components/FunctionPlot";
import { GraphPoint, errorMessage, evaluateAt, formatNumber, sampleGraph, toNumber } from "../../../lib/numeric";

const MAX_INTERVALS = 10000;

function trapezoidal(fx: string, a: number, b: number, n: number): number {
  if (!Number.isInteger(n) || n < 1 || n > MAX_INTERVALS) {
    throw new Error(`n must be a whole number from 1 to ${MAX_INTERVALS}.`);
  }

  const h = (b - a) / n;
  let sum = 0;
  for (let i = 1; i < n; i++) {
    sum += evaluateAt(fx, a + i * h);
  }

  return (h / 2) * (evaluateAt(fx, a) + evaluateAt(fx, b) + 2 * sum);
}

export default function Page() {
  const [fx, setFx] = useState("");
  const [a, setA] = useState("0");
  const [b, setB] = useState("0");
  const [n, setN] = useState("1");
  const [result, setResult] = useState<number | null>(null);
  const [graph, setGraph] = useState<GraphPoint[]>([]);
  const [message, setMessage] = useState("");

  const clear = () => {
    setResult(null);
    setGraph([]);
    setMessage("");
  };

  const calculate = () => {
    clear();
    try {
      if (!fx.trim()) throw new Error("Please enter f(x).");
      const [from, to, intervals] = [toNumber(a, "a"), toNumber(b, "b"), toNumber(n, "n")];
      setResult(trapezoidal(fx, from, to, intervals));
      setGraph(sampleGraph(fx, from, to, intervals));
    } catch (error) {
      setMessage(errorMessage(error));
    }
  };

  const random = async () => {
    clear();
    try {
      const { data } = await axios.get("/api/intergration");
      setA(String(data[0].from));
      setB(String(data[0].to));
      setFx(data[0].equation);
    } catch {
      setMessage("Could not load a random problem. Check that the database is running and has problems in it.");
    }
  };

  const fields = [
    { label: "a", value: a, set: setA },
    { label: "b", value: b, set: setB },
    { label: "Number of intervals (n)", value: n, set: setN },
  ];

  return (
    <MethodCard title="Trapezoidal Rule" message={message}>
      <TextField label="f(x)" required value={fx} onChange={(e) => setFx(e.target.value)} className="w-full" />
      <div className="flex flex-wrap">
        {fields.map(({ label, value, set }) => (
          <TextField
            key={label}
            label={label}
            type="number"
            inputProps={{ step: "any" }}
            required
            value={value}
            onChange={(e) => set(e.target.value)}
            className="w-36 mr-4 mt-4"
          />
        ))}
      </div>
      <div className="flex justify-center space-x-6 mt-6">
        <button onClick={calculate} className="px-6 py-2 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700">
          Calculate
        </button>
        <button onClick={random} className="px-6 py-2 bg-gray-300 text-black rounded-lg shadow-md hover:bg-gray-400">
          Random
        </button>
      </div>

      {result !== null ? <p className="text-xl font-bold mt-6">Result: {formatNumber(result)}</p> : null}
      {graph.length > 0 ? <FunctionPlot points={graph} /> : null}
    </MethodCard>
  );
}
