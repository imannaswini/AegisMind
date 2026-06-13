import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

export default function SignalAreaChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <LineChart data={data}>
        <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
        <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: "#94a3b8", fontSize: 12 }} />
        <YAxis
          domain={[80, 100]}
          tickLine={false}
          axisLine={false}
          tick={{ fill: "#94a3b8", fontSize: 12 }}
        />
        <Tooltip
          contentStyle={{
            background: "rgba(2, 6, 23, 0.92)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "16px",
            color: "#e2e8f0"
          }}
        />
        <Line
          type="monotone"
          dataKey="trust"
          stroke="#3b82f6"
          strokeWidth={3}
          dot={{ fill: "#22d3ee", strokeWidth: 0, r: 4 }}
          activeDot={{ r: 6, stroke: "#22d3ee", strokeWidth: 2 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
