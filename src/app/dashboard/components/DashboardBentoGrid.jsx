"use client";

import React from "react";
import {
  Zap,
  Sparkles,
  FolderOpen,
  Clock,
  Flame,
  AlertTriangle,
} from "lucide-react";

const kpiCards = [
  {
    id: "kpi-credits",
    label: "Credits Remaining",
    value: "3,200",
    subtext: "of 10,000 this cycle",
    change: "-32%",
    changeDir: "down",
    icon: Zap,
    isHero: true,
    isWarning: true,
    warningText: "Low credits — 3,200 remaining. Top up or upgrade.",
    progress: 32,
    progressColor: "from-amber-500 to-red-500",
    bgClass: "bg-amber-500/5 border-amber-500/30",
    iconClass: "text-amber-400 bg-amber-400/15",
    valueClass: "text-amber-300",
  },
  {
    id: "kpi-generations",
    label: "Generations Today",
    value: "47",
    subtext: "+12 vs yesterday",
    change: "+34%",
    changeDir: "up",
    icon: Sparkles,
    isHero: false,
    bgClass: "bg-card border-border",
    iconClass: "text-primary bg-primary/15",
    valueClass: "text-foreground",
  },
  {
    id: "kpi-projects",
    label: "Active Projects",
    value: "12",
    subtext: "3 updated today",
    change: "+2",
    changeDir: "up",
    icon: FolderOpen,
    isHero: false,
    bgClass: "bg-card border-border",
    iconClass: "text-accent bg-accent/15",
    valueClass: "text-foreground",
  },
  {
    id: "kpi-response",
    label: "Avg Response Time",
    value: "1.4s",
    subtext: "GPT-4o · last 24h",
    change: "-0.2s",
    changeDir: "up",
    icon: Clock,
    isHero: false,
    bgClass: "bg-card border-border",
    iconClass: "text-emerald-400 bg-emerald-400/15",
    valueClass: "text-foreground",
  },
  {
    id: "kpi-streak",
    label: "Current Streak",
    value: "14 days",
    subtext: "Keep it going!",
    change: "🔥",
    changeDir: "neutral",
    icon: Flame,
    isHero: false,
    bgClass: "bg-card border-border",
    iconClass: "text-orange-400 bg-orange-400/15",
    valueClass: "text-foreground",
  },
];

export default function DashboardBentoGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-4 gap-4">
      {/* Hero Card */}
      {(() => {
        const card = kpiCards[0];
        const CardIcon = card.icon;

        return (
          <div
            key={card.id}
            className={`col-span-1 sm:col-span-2 lg:col-span-2 xl:col-span-2 2xl:col-span-2 p-5 rounded-2xl border ${card.bgClass} card-hover`}
          >
            {card.isWarning && (
              <div className="flex items-center gap-2 mb-3 px-3 py-2 rounded-lg bg-amber-500/10 border border-amber-500/20">
                <AlertTriangle
                  size={13}
                  className="text-amber-400 flex-shrink-0"
                />
                <p className="text-xs text-amber-300 font-medium">
                  {card.warningText}
                </p>
              </div>
            )}

            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">
                  {card.label}
                </p>

                <p
                  className={`text-4xl font-extrabold font-mono-data ${card.valueClass}`}
                >
                  {card.value}
                </p>

                <p className="text-sm text-muted-foreground mt-1">
                  {card.subtext}
                </p>
              </div>

              <div
                className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${card.iconClass}`}
              >
                <CardIcon size={20} />
              </div>
            </div>

            {card.progress !== undefined && (
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs text-muted-foreground">
                    Credit usage this cycle
                  </span>

                  <span className="text-xs font-semibold text-amber-400 font-mono-data">
                    {card.progress}%
                  </span>
                </div>

                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className={`h-2 rounded-full bg-gradient-to-r ${card.progressColor} transition-all duration-500`}
                    style={{ width: `${card.progress}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        );
      })()}

      {/* Regular Cards */}
      {kpiCards.slice(1).map((card) => {
        const CardIcon = card.icon;

        return (
          <div
            key={card.id}
            className={`p-5 rounded-2xl border ${card.bgClass} card-hover`}
          >
            <div className="flex items-start justify-between mb-3">
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center ${card.iconClass}`}
              >
                <CardIcon size={17} />
              </div>

              <span
                className={`text-xs font-semibold px-2 py-0.5 rounded-md ${
                  card.changeDir === "up"
                    ? "bg-emerald-400/10 text-emerald-400"
                    : card.changeDir === "down"
                      ? "bg-red-400/10 text-red-400"
                      : "bg-orange-400/10 text-orange-400"
                }`}
              >
                {card.change}
              </span>
            </div>

            <p
              className={`text-2xl font-extrabold font-mono-data ${card.valueClass} mb-0.5`}
            >
              {card.value}
            </p>

            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              {card.label}
            </p>

            <p className="text-xs text-muted-foreground mt-0.5">
              {card.subtext}
            </p>
          </div>
        );
      })}
    </div>
  );
}
