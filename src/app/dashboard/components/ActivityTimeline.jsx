"use client";

import React from "react";
import {
  Sparkles,
  Zap,
  CreditCard,
  Settings,
  MessageSquare,
  Image,
} from "lucide-react";

const activities = [
  {
    id: "act-001",
    icon: Sparkles,
    iconColor: "text-primary bg-primary/15",
    title: "Blog post generated",
    desc: "10 Tips for Remote Work",
    time: "8 min ago",
  },
  {
    id: "act-002",
    icon: MessageSquare,
    iconColor: "text-violet-400 bg-violet-400/15",
    title: "New chat started",
    desc: "Microservices architecture",
    time: "2h ago",
  },
  {
    id: "act-003",
    icon: Image,
    iconColor: "text-cyan-400 bg-cyan-400/15",
    title: "4 images generated",
    desc: "Cyberpunk city skyline",
    time: "3h ago",
  },
  {
    id: "act-004",
    icon: Zap,
    iconColor: "text-amber-400 bg-amber-400/15",
    title: "Credits low warning",
    desc: "3,200 credits remaining",
    time: "4h ago",
  },
  {
    id: "act-005",
    icon: CreditCard,
    iconColor: "text-emerald-400 bg-emerald-400/15",
    title: "Pro trial activated",
    desc: "7 days remaining",
    time: "3d ago",
  },
  {
    id: "act-006",
    icon: Settings,
    iconColor: "text-muted-foreground bg-muted",
    title: "API key created",
    desc: "nexus-prod-key-1",
    time: "5d ago",
  },
];

export default function ActivityTimeline() {
  return (
    <div className="rounded-2xl bg-card border border-border overflow-hidden h-full">
      <div className="px-5 py-4 border-b border-border">
        <h3 className="text-sm font-semibold text-foreground">Activity</h3>
        <p className="text-xs text-muted-foreground mt-0.5">
          Recent account events
        </p>
      </div>

      <div className="p-4">
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 top-2 bottom-2 w-px bg-border" />

          <div className="space-y-1">
            {activities.map((act) => {
              const ActivityIcon = act.icon;

              return (
                <div key={act.id} className="flex gap-3 relative pl-1">
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 z-10 ${act.iconColor}`}
                  >
                    <ActivityIcon size={13} />
                  </div>

                  <div className="flex-1 min-w-0 py-1">
                    <p className="text-xs font-medium text-foreground">
                      {act.title}
                    </p>

                    <p className="text-xs text-muted-foreground truncate">
                      {act.desc}
                    </p>

                    <p className="text-xs text-muted-foreground/60 mt-0.5">
                      {act.time}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
