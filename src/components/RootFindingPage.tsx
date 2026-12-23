import { useState } from "react";
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField } from "@mui/material";
import MethodCard from "./MethodCard";
import FunctionPlot from "./FunctionPlot";
import { GraphPoint, RootResult, errorMessage, formatNumber, sampleGraph, toNumber } from "../lib/numeric";

type Props = {
  title: string;
  method: (fx: string, ...values: number[]) => RootResult;
  /** Labels of the starting values, in the order the method takes them. */
  inputs: string[];
  functionLabel?: string;
  helperText?: string;
  columnLabel: string;
  /** Plot f(x) between the first two starting values. */
  graph?: boolean;
};

export default function RootFindingPage({ title, method, inputs, functionLabel = "f(x)", helperText, columnLabel, graph = false }: Props) {
  const [fx, setFx] = useState("");
  const [values, setValues] = useState<string[]>(inputs.map(() => ""));
  const [answer, setAnswer] = useState<RootResult | null>(null);
  const [points, setPoints] = useState<GraphPoint[]>([]);
  const [message, setMessage] = useState("");

  const calculate = () => {
    setAnswer(null);
    setPoints([]);
    setMessage("");
    try {
      if (!fx.trim()) throw new Error(`Please enter ${functionLabel}.`);
      const numbers = values.map((value, i) => toNumber(value, inputs[i]));
      if (graph) setPoints(sampleGraph(fx, numbers[0], numbers[1], 50));
      setAnswer(method(fx, ...numbers));
    } catch (error) {
      setMessage(errorMessage(error));
    }
  };

  return (
    <MethodCard title={title} message={message}>
      <div className="flex flex-wrap">
        <TextField
          label={functionLabel}
          helperText={helperText}
          required
          value={fx}
          onChange={(e) => setFx(e.target.value)}
          className="w-full"
        />
        {inputs.map((label, i) => (
          <TextField
            key={label}
            label={label}
            type="number"
            inputProps={{ step: "any" }}
            required
            value={values[i]}
            onChange={(e) => setValues(values.map((value, k) => (k === i ? e.target.value : value)))}
            className="w-36 mr-4 mt-4"
          />
        ))}
        <button onClick={calculate} className="btn btn-4 w-36 mt-4 bg-blue-500 text-white p-2 rounded">
          Calculate
        </button>
      </div>

      {answer ? (
        <>
          <p className="text-xl font-bold mb-4 mt-4">Result: {formatNumber(answer.result[answer.result.length - 1])}</p>
          <TableContainer component={Paper} className="mt-4">
            <Table aria-label="iterations" className="min-w-full">
              <TableHead>
                <TableRow>
                  <TableCell align="center" className="font-bold">Iteration</TableCell>
                  <TableCell align="center" className="font-bold">{columnLabel}</TableCell>
                  <TableCell align="center" className="font-bold">Error (%)</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {answer.result.map((item, index) => (
                  <TableRow key={index}>
                    <TableCell align="center">{index + 1}</TableCell>
                    <TableCell align="center">{formatNumber(item, 9)}</TableCell>
                    <TableCell align="center">{formatNumber(answer.error[index])}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </>
      ) : null}
      {points.length > 0 ? <FunctionPlot points={points} /> : null}
    </MethodCard>
  );
}
