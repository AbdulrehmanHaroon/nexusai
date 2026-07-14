"use client";

import React from "react";
import {
  MessageSquare,
  Image,
  FileText,
  Code2,
  FileUser,
  Plus,
  ArrowRight,
} from "lucide-react";
import { toast } from "sonner";

const quickActions = [
  {
    id: "qa-chat",
    icon: MessageSquare,
    label: "Start AI Chat",
    desc: "Chat with GPT-4o or Claude",
    color: "from-violet-500/20 to-purple-600/10",
    iconColor: "text-violet-400",
    borderColor: "hover:border-violet-500/40",
  },
  {
    id: "qa-image",
    icon: Image,
    label: "Generate Image",
    desc: "Create with DALL-E 3",
    color: "from-cyan-500/20 to-blue-600/10",
    iconColor: "text-cyan-400",
    borderColor: "hover:border-cyan-500/40",
  },
  {
    id: "qa-content",
    icon: FileText,
    label: "Write Content",
    desc: "Blog, email, social copy",
    color: "from-emerald-500/20 to-teal-600/10",
    iconColor: "text-emerald-400",
    borderColor: "hover:border-emerald-500/40",
  },
  {
    id: "qa-code",
    icon: Code2,
    label: "Generate Code",
    desc: "40+ languages supported",
    color: "from-amber-500/20 to-orange-600/10",
    iconColor: "text-amber-400",
    borderColor: "hover:border-amber-500/40",
  },
  {
    id: "qa-resume",
    icon: FileUser,
    label: "Build Resume",
    desc: "ATS-optimized templates",
    color: "from-rose-500/20 to-pink-600/10",
    iconColor: "text-rose-400",
    borderColor: "hover:border-rose-500/40",
  },
  {
    id: "qa-project",
    icon: Plus,
    label: "New Project",
    desc: "Organize your generations",
    color: "from-muted/60 to-muted/20",
    iconColor: "text-muted-foreground",
    borderColor: "hover:border-border",
  },
];

export default function QuickActions() {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-foreground">Quick Actions</h3>

        <button className="flex items-center gap-1 text-xs text-primary hover:text-primary/80 transition-colors">
          All tools <ArrowRight size={12} />
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 xl:grid-cols-6 2xl:grid-cols-6 gap-3">
        {quickActions.map((action) => {
          const ActionIcon = action.icon;

          return (
            <button
              key={action.id}
              onClick={() => toast.success(`Opening ${action.label}...`)}
              className={`
                flex flex-col items-start p-4 rounded-2xl border border-border
                bg-gradient-to-br ${action.color}
                ${action.borderColor}
                transition-all duration-200 hover:-translate-y-1 hover:shadow-card
                active:scale-95 text-left group
              `}
            >
              <div className="w-9 h-9 rounded-xl bg-background/50 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-200">
                <ActionIcon size={17} className={action.iconColor} />
              </div>

              <p className="text-sm font-semibold text-foreground leading-tight">
                {action.label}
              </p>

              <p className="text-xs text-muted-foreground mt-0.5 leading-snug">
                {action.desc}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
