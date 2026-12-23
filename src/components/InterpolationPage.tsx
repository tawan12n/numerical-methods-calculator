import { useState } from "react";
import { Checkbox, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField } from "@mui/material";
import MethodCard from "./MethodCard";
import NumberInput from "./NumberInput";
import { errorMessage, formatNumber, toNumber } from "../lib/numeric";

export type Coordinate = { x: number; y: number };

type Row = { x: string; y: string; checked: boolean };

const MAX_POINTS = 50;
const emptyRows = (count: number): Row[] => Array.from({ length: count }, () => ({ x: "", y: "", checked: false }));

type Props = { title: string; interpolate: (points: Coordinate[], x: number) => number };

export default function InterpolationPage({ title, interpolate }: Props) {
  // Rows beyond count are hidden but kept, so shrinking the table loses nothing.
  const [rows, setRows] = useState<Row[]>(emptyRows(5));
  const [count, setCount] = useState(5);
  const [target, setTarget] = useState("");
  const [result, setResult] = useState<number | null>(null);
  const [message, setMessage] = useState("");

  const visible = rows.slice(0, count);
  const selected = visible.filter((row) => row.checked).length;

  const clear = () => {
    setResult(null);
    setMessage("");
  };

  const resize = (value: number) => {
    const next = Math.min(MAX_POINTS, Math.max(1, Math.floor(value)));
    setCount(next);
    setRows((current) => [...current, ...emptyRows(Math.max(0, next - current.length))]);
    clear();
  };

  const updateRow = (index: number, change: Partial<Row>) => {
    setRows((current) => current.map((row, i) => (i === index ? { ...row, ...change } : row)));
    clear();
  };

  const calculate = () => {
    clear();
    try {
      const x = toNumber(target, "target x");
      const points: Coordinate[] = [];
      visible.forEach((row, i) => {
        if (!row.checked) return;
        const point = { x: toNumber(row.x, `x${i + 1}`), y: toNumber(row.y, `y${i + 1}`) };
        if (points.some((other) => other.x === point.x)) {
          throw new Error(`x = ${point.x} is used more than once. Every selected point needs a different x.`);
        }
        points.push(point);
      });
      if (points.length === 0) throw new Error("Please select the points to use.");
      setResult(interpolate(points, x));
    } catch (error) {
      setMessage(errorMessage(error));
    }
  };

  return (
    <MethodCard title={title} message={message}>
      <div className="flex flex-wrap items-center">
        <TextField
          label="Target x"
          type="number"
          inputProps={{ step: "any" }}
          required
          value={target}
          onChange={(e) => { setTarget(e.target.value); clear(); }}
          className="w-1/2 mr-4"
        />
        <span className="mr-2">Points (1 to {MAX_POINTS})</span>
        <NumberInput label="Number of points" value={count} onChange={resize} className="w-20" />
      </div>

      <TableContainer component={Paper} className="mt-4">
        <Table aria-label="points" className="min-w-full">
          <TableHead>
            <TableRow>
              <TableCell align="center" className="w-16">
                <Checkbox
                  inputProps={{ "aria-label": "Select all points" }}
                  checked={selected === count}
                  indeterminate={selected > 0 && selected < count}
                  onChange={(e) => {
                    const checked = e.target.checked;
                    setRows((current) => current.map((row, i) => (i < count ? { ...row, checked } : row)));
                    clear();
                  }}
                />
              </TableCell>
              <TableCell align="center" className="font-bold">Point</TableCell>
              <TableCell align="center" className="font-bold">X</TableCell>
              <TableCell align="center" className="font-bold">Y</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {visible.map((row, i) => (
              <TableRow key={i} className={row.checked ? "bg-slate-200" : ""}>
                <TableCell align="center" className="w-10">
                  <Checkbox
                    inputProps={{ "aria-label": `Select point ${i + 1}` }}
                    checked={row.checked}
                    onChange={(e) => updateRow(i, { checked: e.target.checked })}
                  />
                </TableCell>
                <TableCell align="center">{i + 1}</TableCell>
                {(["x", "y"] as const).map((axis) => (
                  <TableCell key={axis} align="center">
                    <TextField
                      label={`${axis}${i + 1}`}
                      type="number"
                      inputProps={{ step: "any" }}
                      value={row[axis]}
                      onChange={(e) => updateRow(i, { [axis]: e.target.value })}
                      className="w-36"
                    />
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <button onClick={calculate} className="btn btn-4 w-36 mt-4 bg-blue-500 text-white p-2 rounded">
        Calculate
      </button>
      {result !== null ? <p className="text-xl mt-4 text-center">Result: {formatNumber(result)}</p> : null}
    </MethodCard>
  );
}
