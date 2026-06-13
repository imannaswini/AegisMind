import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

export default function ThreatPulseChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <AreaChart data={data}>
        <defs>
          <linearGradient id="blockedGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.55} />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="warningGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.4} />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.06)" />
        <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: "#94a3b8", fontSize: 12 }} />
        <YAxis tickLine={false} axisLine={false} tick={{ fill: "#94a3b8", fontSize: 12 }} />
        <Tooltip
          contentStyle={{
            background: "rgba(2, 6, 23, 0.92)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "16px",
            color: "#e2e8f0"
          }}
        />
        <Area
          type="monotone"
          dataKey="blocked"
          stroke="#22d3ee"
          strokeWidth={2.5}
          fill="url(#blockedGradient)"
        />
        <Area
          type="monotone"
          dataKey="warnings"
          stroke="#8b5cf6"
          strokeWidth={2}
          fill="url(#warningGradient)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
