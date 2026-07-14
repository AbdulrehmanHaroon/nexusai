"use client";

import React from "react";
import dynamic from "next/dynamic";

const CreditUsageChart = dynamic(() => import("./CreditUsageChart"), {
  ssr: false,
});

const ToolUsageChart = dynamic(() => import("./ToolUsageChart"), {
  ssr: false,
});

export default function DashboardCharts() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-3 gap-5">
      <div className="lg:col-span-2">
        <CreditUsageChart />
      </div>

      <div className="lg:col-span-1">
        <ToolUsageChart />
      </div>
    </div>
  );
}
