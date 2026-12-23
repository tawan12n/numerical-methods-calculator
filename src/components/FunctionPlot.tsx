import dynamic from "next/dynamic";
import type { GraphPoint } from "../lib/numeric";

const Plot = dynamic(() => import("react-plotly.js"), { ssr: false });

export default function FunctionPlot({ points }: { points: GraphPoint[] }) {
  return (
    <div className="mt-6 overflow-x-auto">
      <Plot
        data={[
          {
            x: points.map((point) => point.x),
            y: points.map((point) => point.y),
            type: "scatter",
            mode: "lines+markers",
            marker: { color: "red" },
          },
        ]}
        layout={{ width: 500, height: 450, title: { text: "Graph" } }}
      />
    </div>
  );
}
