"use client";

import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// Backend integration point: replace with API call to fetch 14-day credit usage
const creditData = [
  { date: "Jun 29", credits: 320 },
  { date: "Jun 30", credits: 580 },
  { date: "Jul 1", credits: 420 },
  { date: "Jul 2", credits: 750 },
  { date: "Jul 3", credits: 290 },
  { date: "Jul 4", credits: 180 },
  { date: "Jul 5", credits: 640 },
  { date: "Jul 6", credits: 890 },
  { date: "Jul 7", credits: 710 },
  { date: "Jul 8", credits: 950 },
  { date: "Jul 9", credits: 480 },
  { date: "Jul 10", credits: 820 },
  { date: "Jul 11", credits: 1040 },
  { date: "Jul 12", credits: 340 },
];

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;

  return (
    <div className="bg-card border border-border rounded-xl px-3 py-2 shadow-card">
      <p className="text-xs text-muted-foreground mb-1">{label}</p>

      <p className="text-sm font-bold text-foreground font-mono-data">
        {payload[0].value.toLocaleString()} credits
      </p>
    </div>
  );
}

export default function CreditUsageChart() {
  return (
    <div className="p-5 rounded-2xl bg-card border border-border h-full">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-sm font-semibold text-foreground">
            Credit Consumption
          </h3>

          <p className="text-xs text-muted-foreground mt-0.5">
            Last 14 days · daily usage
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-primary" />
            <span className="text-xs text-muted-foreground">Credits used</span>
          </div>

          <span className="text-xs font-semibold text-foreground font-mono-data bg-muted px-2 py-1 rounded-lg">
            6,800 total
          </span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={200}>
        <AreaChart
          data={creditData}
          margin={{ top: 4, right: 4, left: -20, bottom: 0 }}
        >
          <defs>
            <linearGradient id="creditGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid
            strokeDasharray="3 3"
            stroke="var(--border)"
            vertical={false}
          />

          <XAxis
            dataKey="date"
            tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
            tickLine={false}
            axisLine={false}
            interval={2}
          />

          <YAxis
            tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
            tickLine={false}
            axisLine={false}
          />

          <Tooltip content={<CustomTooltip />} />

          <Area
            type="monotone"
            dataKey="credits"
            stroke="var(--primary)"
            strokeWidth={2}
            fill="url(#creditGradient)"
            dot={false}
            activeDot={{
              r: 4,
              fill: "var(--primary)",
              strokeWidth: 0,
            }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
