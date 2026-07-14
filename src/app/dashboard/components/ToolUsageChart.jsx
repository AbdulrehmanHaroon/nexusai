"use client";

import React from "react";
import {
  RadialBarChart,
  RadialBar,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const toolData = [
  { name: "AI Chat", usage: 38, fill: "#7C3AED" },
  { name: "Content", usage: 27, fill: "#06B6D4" },
  { name: "Code", usage: 19, fill: "#10B981" },
  { name: "Images", usage: 11, fill: "#F59E0B" },
  { name: "Resume", usage: 5, fill: "#F43F5E" },
];

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;

  const d = payload[0].payload;

  return (
    <div className="bg-card border border-border rounded-xl px-3 py-2 shadow-card">
      <p className="text-xs font-semibold text-foreground">{d.name}</p>

      <p className="text-sm font-bold text-foreground font-mono-data">
        {d.usage}%
      </p>
    </div>
  );
}

export default function ToolUsageChart() {
  return (
    <div className="p-5 rounded-2xl bg-card border border-border h-full">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-foreground">Tool Usage</h3>

        <p className="text-xs text-muted-foreground mt-0.5">
          Distribution this month
        </p>
      </div>

      <ResponsiveContainer width="100%" height={160}>
        <RadialBarChart
          cx="50%"
          cy="50%"
          innerRadius="30%"
          outerRadius="90%"
          data={toolData}
          startAngle={90}
          endAngle={-270}
        >
          <RadialBar
            dataKey="usage"
            cornerRadius={4}
            background={{ fill: "var(--muted)" }}
          />

          <Tooltip content={<CustomTooltip />} />
        </RadialBarChart>
      </ResponsiveContainer>

      <div className="space-y-2 mt-3">
        {toolData.map((tool) => (
          <div
            key={`tool-legend-${tool.name}`}
            className="flex items-center justify-between"
          >
            <div className="flex items-center gap-2">
              <div
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{ backgroundColor: tool.fill }}
              />

              <span className="text-xs text-muted-foreground">{tool.name}</span>
            </div>

            <span className="text-xs font-semibold text-foreground font-mono-data">
              {tool.usage}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
