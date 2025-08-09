"use client";
import { LineChart, Line, XAxis, YAxis, Tooltip, ReferenceLine, ResponsiveContainer } from "recharts";

export type WeightPoint = { weighed_at: string; value: number; };
export function WeightChart({
  data,
  target,
  interimTarget,
  minVal,
  maxStart
}: {
  data: WeightPoint[];
  target?: number;
  interimTarget?: number;
  minVal?: number;
  maxStart?: number;
}) {
  return (
    <div className="w-full h-64 rounded-2xl bg-white shadow p-3">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <XAxis dataKey="weighed_at" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="value" dot strokeWidth={2} />
          {target && <ReferenceLine y={target} strokeDasharray="4 4" label="Objetivo final" />}
          {interimTarget && <ReferenceLine y={interimTarget} strokeDasharray="4 4" label="Objetivo próximo" />}
          {typeof minVal === "number" && <ReferenceLine y={minVal} label="Mínimo" strokeDasharray="2 4" />}
          {typeof maxStart === "number" && <ReferenceLine y={maxStart} label="Inicial máx." strokeDasharray="2 4" />}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
