"use client";

import React from "react";
import AppLayout from "@/components/AppLayout";
import DashboardBentoGrid from "./components/DashboardBentoGrid";
import DashboardCharts from "./components/DashboardCharts";
import RecentGenerations from "./components/RecentGenerations";
import QuickActions from "./components/QuickActions";
import ActivityTimeline from "./components/ActivityTimeline";

export default function DashboardPage() {
  return (
    <AppLayout activePage="nav-dashboard">
      <div className="space-y-6">
        {/* Welcome Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-foreground">
              Good morning, Anika ☀️
            </h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              Saturday, July 12, 2026 · Your Pro trial ends in 4 days
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">
              Last updated 2m ago
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          </div>
        </div>

        {/* KPI Bento Grid */}
        <DashboardBentoGrid />

        {/* Charts */}
        <DashboardCharts />

        {/* Bottom Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <RecentGenerations />
          </div>

          <div className="lg:col-span-1">
            <ActivityTimeline />
          </div>
        </div>

        {/* Quick Actions */}
        <QuickActions />
      </div>
    </AppLayout>
  );
}
