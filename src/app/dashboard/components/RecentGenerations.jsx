"use client";

import React, { useState } from "react";
import {
  MessageSquare,
  Image,
  FileText,
  Code2,
  FileUser,
  Copy,
  Check,
  ExternalLink,
} from "lucide-react";
import { toast } from "sonner";

const recentGenerations = [
  {
    id: "gen-001",
    tool: "Content Writer",
    toolIcon: FileText,
    toolColor: "bg-emerald-500/15 text-emerald-400",
    title: "10 Tips for Effective Remote Work in 2026",
    preview:
      "Remote work has fundamentally changed how we think about productivity. Here are the top strategies...",
    model: "GPT-4o",
    credits: 180,
    time: "8 min ago",
    status: "completed",
  },
  {
    id: "gen-002",
    tool: "Code Generator",
    toolIcon: Code2,
    toolColor: "bg-amber-500/15 text-amber-400",
    title: "React custom hook: useIntersectionObserver",
    preview:
      "export function useIntersectionObserver(ref, options) { const [isVisible, setIsVisible] = useState(false)...",
    model: "GPT-4o",
    credits: 95,
    time: "24 min ago",
    status: "completed",
  },
  {
    id: "gen-003",
    tool: "Image Generator",
    toolIcon: Image,
    toolColor: "bg-cyan-500/15 text-cyan-400",
    title: "Futuristic city skyline at dusk, cyberpunk aesthetic",
    preview: "Generated 4 variations · 1024×1024 · DALL-E 3",
    model: "DALL-E 3",
    credits: 400,
    time: "1h ago",
    status: "completed",
  },
  {
    id: "gen-004",
    tool: "AI Chat",
    toolIcon: MessageSquare,
    toolColor: "bg-violet-500/15 text-violet-400",
    title: "Explaining microservices architecture to a non-technical CEO",
    preview:
      "Microservices are like a well-organized company where each department handles one specific task...",
    model: "Claude 3.5",
    credits: 65,
    time: "2h ago",
    status: "completed",
  },
  {
    id: "gen-005",
    tool: "Resume Builder",
    toolIcon: FileUser,
    toolColor: "bg-rose-500/15 text-rose-400",
    title: "Senior Product Manager Resume — Tech Industry",
    preview: "Modern template · 2 pages · ATS score 94%",
    model: "GPT-4o",
    credits: 120,
    time: "3h ago",
    status: "completed",
  },
];

export default function RecentGenerations() {
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);

    toast.success("Copied to clipboard");

    setTimeout(() => {
      setCopiedId(null);
    }, 1500);
  };

  return (
    <div className="rounded-2xl bg-card border border-border overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-border">
        <div>
          <h3 className="text-sm font-semibold text-foreground">
            Recent Generations
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            Your last 6 AI outputs
          </p>
        </div>

        <button className="text-xs font-medium text-primary hover:text-primary/80 transition-colors">
          View all history
        </button>
      </div>

      <div className="divide-y divide-border">
        {recentGenerations.map((gen) => {
          const ActionIcon = gen.toolIcon;

          return (
            <div
              key={gen.id}
              className="flex items-start gap-3 px-5 py-3.5 hover:bg-muted/30 transition-colors group"
            >
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 ${gen.toolColor}`}
              >
                <ActionIcon size={14} />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      {gen.title}
                    </p>

                    <p className="text-xs text-muted-foreground mt-0.5 truncate">
                      {gen.preview}
                    </p>
                  </div>

                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
                    <button
                      onClick={() => handleCopy(gen.id, gen.preview)}
                      className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                      title="Copy output"
                    >
                      {copiedId === gen.id ? (
                        <Check size={13} className="text-emerald-400" />
                      ) : (
                        <Copy size={13} />
                      )}
                    </button>

                    <button
                      className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                      title="Open generation"
                    >
                      <ExternalLink size={13} />
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-3 mt-1.5">
                  <span className="text-xs text-muted-foreground">
                    {gen.tool}
                  </span>

                  <span className="text-muted-foreground/40 text-xs">·</span>

                  <span className="text-xs text-muted-foreground font-mono-data">
                    {gen.model}
                  </span>

                  <span className="text-muted-foreground/40 text-xs">·</span>

                  <span className="text-xs font-mono-data text-muted-foreground">
                    {gen.credits} cr
                  </span>

                  <span className="text-muted-foreground/40 text-xs">·</span>

                  <span className="text-xs text-muted-foreground">
                    {gen.time}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
