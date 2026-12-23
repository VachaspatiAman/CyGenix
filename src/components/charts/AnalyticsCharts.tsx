"use client";

import React from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

const tooltipStyle = {
  backgroundColor: "#FCFAF6",
  border: "1px solid #D9CCBA",
  borderRadius: "10px",
  fontSize: "12px",
  color: "#38251B",
};

export function CreditTrendChart({
  data,
  seriesA,
  seriesB,
  height = 260,
}: {
  data: Array<Record<string, string | number>>;
  seriesA: { key: string; label: string; color?: string };
  seriesB?: { key: string; label: string; color?: string };
  height?: number;
}) {
  return (
    <div style={{ width: "100%", height }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
          <defs>
            <linearGradient id="cyGradA" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={seriesA.color ?? "#7D562F"} stopOpacity={0.28} />
              <stop offset="95%" stopColor={seriesA.color ?? "#7D562F"} stopOpacity={0.02} />
            </linearGradient>
            {seriesB && (
              <linearGradient id="cyGradB" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={seriesB.color ?? "#71816A"} stopOpacity={0.26} />
                <stop offset="95%" stopColor={seriesB.color ?? "#71816A"} stopOpacity={0.02} />
              </linearGradient>
            )}
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#E9DFD0" vertical={false} />
          <XAxis
            dataKey="label"
            tick={{ fill: "#786657", fontSize: 11 }}
            axisLine={{ stroke: "#D9CCBA" }}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "#786657", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip contentStyle={tooltipStyle} />
          <Legend wrapperStyle={{ fontSize: 12, color: "#38251B" }} />
          <Area
            type="monotone"
            dataKey={seriesA.key}
            name={seriesA.label}
            stroke={seriesA.color ?? "#7D562F"}
            strokeWidth={2}
            fill="url(#cyGradA)"
          />
          {seriesB && (
            <Area
              type="monotone"
              dataKey={seriesB.key}
              name={seriesB.label}
              stroke={seriesB.color ?? "#71816A"}
              strokeWidth={2}
              fill="url(#cyGradB)"
            />
          )}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function SimpleBarChart({
  data,
  bars,
  height = 250,
}: {
  data: Array<Record<string, string | number>>;
  bars: Array<{ key: string; label: string; color: string }>;
  height?: number;
}) {
  return (
    <div style={{ width: "100%", height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E9DFD0" vertical={false} />
          <XAxis
            dataKey="label"
            tick={{ fill: "#786657", fontSize: 11 }}
            axisLine={{ stroke: "#D9CCBA" }}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "#786657", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip contentStyle={tooltipStyle} />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          {bars.map((b) => (
            <Bar
              key={b.key}
              dataKey={b.key}
              name={b.label}
              fill={b.color}
              radius={[6, 6, 0, 0]}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
