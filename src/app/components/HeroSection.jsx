"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, Zap, Star } from "lucide-react";

const rotatingWords = ["Content", "Images", "Code", "Resumes", "Ideas"];

export default function HeroSection() {
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % rotatingWords.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      {/* Background gradients */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-primary/20 rounded-full blur-[120px] opacity-40" />
        <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-accent/15 rounded-full blur-[100px] opacity-30" />
        <div className="absolute bottom-0 left-1/4 w-[300px] h-[300px] bg-primary/10 rounded-full blur-[80px] opacity-25" />
      </div>
      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div className="relative max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-primary/30 mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse-slow" />
          <span className="text-xs font-semibold text-accent">
            Introducing NexusAI v2.0 — Now with GPT-4o
          </span>
          <ArrowRight size={12} className="text-accent" />
        </div>

        {/* Headline */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-extrabold leading-tight tracking-tight mb-6">
          <span className="text-foreground">Generate </span>
          <span className="gradient-text inline-block min-w-[200px] sm:min-w-[280px] lg:min-w-[360px]">
            {rotatingWords[wordIndex]}
          </span>
          <br />
          <span className="text-foreground">with AI in Seconds</span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
          NexusAI combines 6 powerful AI tools into one sleek platform — chat,
          write, generate images, build code, craft resumes, and more. No
          switching tabs. No context loss.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-12">
          <Link
            href="/sign-up-login-screen"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-semibold btn-primary rounded-xl shadow-glow-primary"
          >
            <Sparkles size={18} />
            Start Creating Free
            <ArrowRight size={16} />
          </Link>
          <Link
            href="/sign-up-login-screen"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-medium btn-ghost rounded-xl"
          >
            View Live Demo
          </Link>
        </div>

        {/* Social proof row */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground mb-16">
          <div className="flex items-center gap-1.5">
            <div className="flex -space-x-2">
              {[
                "bg-violet-500",
                "bg-cyan-500",
                "bg-emerald-500",
                "bg-amber-500",
              ].map((color, i) => (
                <div
                  key={`avatar-${i}`}
                  className={`w-7 h-7 rounded-full ${color} border-2 border-background`}
                />
              ))}
            </div>
            <span>
              <strong className="text-foreground">12,400+</strong> creators
            </span>
          </div>
          <div className="flex items-center gap-1">
            {[0, 1, 2, 3, 4].map((i) => (
              <Star
                key={`star-${i}`}
                size={14}
                className="fill-amber-400 text-amber-400"
              />
            ))}
            <span className="ml-1">
              <strong className="text-foreground">4.9</strong> rating
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Zap size={14} className="text-accent" />
            <span>
              <strong className="text-foreground">2M+</strong> generations this
              month
            </span>
          </div>
        </div>

        {/* Hero dashboard mockup */}
        <div className="relative max-w-4xl mx-auto animate-float">
          <div className="glass rounded-2xl border border-border/60 overflow-hidden shadow-[0_32px_80px_rgba(0,0,0,0.6)]">
            {/* Mockup topbar */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-card/80">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/70" />
                <div className="w-3 h-3 rounded-full bg-amber-500/70" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/70" />
              </div>
              <div className="flex-1 mx-4 h-5 bg-muted/50 rounded-md" />
            </div>

            {/* Mockup content */}
            <div className="p-6 grid grid-cols-3 gap-4">
              {/* Sidebar mockup */}
              <div className="col-span-1 space-y-2">
                {[80, 60, 70, 55, 65].map((w, i) => (
                  <div
                    key={`sidebar-item-${i}`}
                    className="flex items-center gap-2"
                  >
                    <div className="w-4 h-4 rounded bg-muted/60 flex-shrink-0" />
                    <div
                      className="h-2.5 bg-muted/40 rounded"
                      style={{ width: `${w}%` }}
                    />
                  </div>
                ))}
              </div>

              {/* Content mockup */}
              <div className="col-span-2 space-y-3">
                <div className="grid grid-cols-3 gap-2">
                  {[
                    {
                      color: "from-violet-500/20 to-violet-500/5",
                      label: "3,200",
                      sub: "Credits",
                    },
                    {
                      color: "from-cyan-500/20 to-cyan-500/5",
                      label: "47",
                      sub: "Today",
                    },
                    {
                      color: "from-emerald-500/20 to-emerald-500/5",
                      label: "12",
                      sub: "Projects",
                    },
                  ].map((card, i) => (
                    <div
                      key={`mock-card-${i}`}
                      className={`p-3 rounded-xl bg-gradient-to-br ${card.color} border border-white/5`}
                    >
                      <div className="text-lg font-bold text-foreground font-mono-data">
                        {card.label}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {card.sub}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="h-28 bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl border border-border/40 flex items-end px-4 pb-3 gap-1">
                  {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88].map(
                    (h, i) => (
                      <div
                        key={`bar-${i}`}
                        className="flex-1 rounded-t bg-gradient-to-t from-primary/60 to-accent/40"
                        style={{ height: `${h}%` }}
                      />
                    ),
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Floating badges */}
          <div className="absolute -top-4 -right-4 glass rounded-xl border border-border px-3 py-2 shadow-card hidden sm:block">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-semibold text-foreground">
                AI Generating...
              </span>
            </div>
          </div>
          <div className="absolute -bottom-4 -left-4 glass rounded-xl border border-border px-3 py-2 shadow-card hidden sm:block">
            <div className="flex items-center gap-2">
              <Zap size={12} className="text-accent" />
              <span className="text-xs font-semibold text-foreground">
                1.2s response
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
