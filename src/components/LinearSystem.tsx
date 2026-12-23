import { useState } from "react";
import MethodCard from "./MethodCard";
import NumberInput from "./NumberInput";
import { Iteration, randomDominantSystem, randomSystem } from "../lib/linear";
import { errorMessage, formatNumber } from "../lib/numeric";

const buttonClass = "btn btn-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-700";
const cellClass = "border border-gray-300 p-2";

const zeros = (n: number) => Array.from({ length: n }, () => 0);
const zeroSystem = (n: number) => Array.from({ length: n }, () => zeros(n + 1));

type FormProps = {
  matrix: number[][];
  maxDimension: number;
  onResize: (dimension: number) => void;
  onChange: (matrix: number[][]) => void;
  random: (dimension: number) => number[][];
};

function MatrixForm({ matrix, maxDimension, onResize, onChange, random }: FormProps) {
  const dimension = matrix.length;
  return (
    <>
      <h2 className="text-xl mb-2">Dimension (2 to {maxDimension})</h2>
      <div className="flex items-center mb-4">
        <NumberInput
          label="Dimension"
          value={dimension}
          onChange={(value) => {
            const next = Math.min(maxDimension, Math.max(2, Math.floor(value)));
            if (next !== dimension) onResize(next);
          }}
        />
        <button
          onClick={() => onChange(random(dimension))}
          className="ml-2 px-3 py-1 text-sm bg-green-500 text-white rounded hover:bg-green-700"
        >
          Random Test Case
        </button>
      </div>

      <h2 className="text-xl mb-2">Matrix [A | B]</h2>
      <div className="overflow-x-auto">
        {matrix.map((row, i) => (
          <div key={i} className="mb-4 whitespace-nowrap">
            {row.map((value, j) => (
              <NumberInput
                // The key includes the size, so resizing always gives fresh cells.
                key={`${dimension}-${j}`}
                label={j === dimension ? `b${i + 1}` : `a${i + 1}${j + 1}`}
                value={value}
                onChange={(next) =>
                  onChange(matrix.map((r, k) => (k === i ? r.map((v, m) => (m === j ? next : v)) : r)))
                }
                className="w-24"
              />
            ))}
          </div>
        ))}
      </div>
    </>
  );
}

type DirectProps = {
  title: string;
  solve: (matrix: number[][]) => number[];
  random?: (dimension: number) => number[][];
  maxDimension?: number;
};

/** Page for methods that give the answer directly. */
export function DirectSolverPage({ title, solve, random = randomSystem, maxDimension = 10 }: DirectProps) {
  const [matrix, setMatrix] = useState(zeroSystem(2));
  const [result, setResult] = useState<number[]>([]);
  const [message, setMessage] = useState("");

  const update = (next: number[][]) => {
    setMatrix(next);
    setResult([]);
    setMessage("");
  };

  const calculate = () => {
    setResult([]);
    setMessage("");
    try {
      setResult(solve(matrix));
    } catch (error) {
      setMessage(errorMessage(error));
    }
  };

  return (
    <MethodCard title={title} message={message} wide>
      <MatrixForm matrix={matrix} maxDimension={maxDimension} onResize={(n) => update(zeroSystem(n))} onChange={update} random={random} />
      <button onClick={calculate} className={buttonClass}>Calculate</button>
      {result.length > 0 ? (
        <table className="mt-4 border-collapse border border-gray-300">
          <tbody>
            {result.map((value, i) => (
              <tr key={i}>
                <td className={cellClass}>X{i + 1}:</td>
                <td className={cellClass}>{formatNumber(value, 4)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : null}
    </MethodCard>
  );
}

type IterativeProps = {
  title: string;
  solve: (matrix: number[][], x0: number[], es: number) => Iteration[];
  random?: (dimension: number) => number[][];
  toleranceLabel?: string;
  errorLabel?: string;
};

/** Page for methods that improve an initial guess step by step. */
export function IterativeSolverPage({
  title,
  solve,
  random = randomDominantSystem,
  toleranceLabel = "Stop when the error (%) is at most",
  errorLabel = "Error (%)",
}: IterativeProps) {
  const [matrix, setMatrix] = useState(zeroSystem(2));
  const [x0, setX0] = useState(zeros(2));
  const [es, setEs] = useState(0.001);
  const [iterations, setIterations] = useState<Iteration[]>([]);
  const [message, setMessage] = useState("");

  const clear = () => {
    setIterations([]);
    setMessage("");
  };

  const calculate = () => {
    clear();
    try {
      if (!(es > 0)) throw new Error("The error tolerance must be greater than 0.");
      setIterations(solve(matrix, x0, es));
    } catch (error) {
      setMessage(errorMessage(error));
    }
  };

  return (
    <MethodCard title={title} message={message} wide>
      <h2 className="text-xl mb-2">{toleranceLabel}</h2>
      <div className="mb-4">
        <NumberInput label="Error tolerance" value={es} onChange={(value) => { setEs(value); clear(); }} />
      </div>
      <MatrixForm
        matrix={matrix}
        maxDimension={10}
        onResize={(n) => { setMatrix(zeroSystem(n)); setX0(zeros(n)); clear(); }}
        onChange={(next) => { setMatrix(next); clear(); }}
        random={random}
      />
      <h2 className="text-xl mb-2">Initial X</h2>
      <div className="mb-4">
        {x0.map((value, i) => (
          <NumberInput
            key={`${x0.length}-${i}`}
            label={`Initial x${i + 1}`}
            value={value}
            onChange={(next) => { setX0(x0.map((v, k) => (k === i ? next : v))); clear(); }}
            className="w-24"
          />
        ))}
      </div>
      <button onClick={calculate} className={buttonClass}>Calculate</button>
      {iterations.length > 0 ? (
        <table className="mt-4 border-collapse border border-gray-300">
          <thead>
            <tr>
              {["Iteration", "X", "Value", errorLabel].map((heading) => (
                <th key={heading} className="px-4 py-2">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {iterations.map((iteration, k) =>
              iteration.x.map((value, i) => (
                <tr key={`${k}-${i}`}>
                  <td className={cellClass}>{k + 1}</td>
                  <td className={cellClass}>x{i + 1}</td>
                  <td className={cellClass}>{formatNumber(value)}</td>
                  <td className={cellClass}>{formatNumber(iteration.error[i])}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      ) : null}
    </MethodCard>
  );
}
