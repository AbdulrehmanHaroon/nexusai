"use client";

import React, { useState } from "react";
import LoginForm from "./LoginForm";
import SignupForm from "./SignupForm";
import {
  Sparkles,
  MessageSquare,
  Image,
  Code2,
  FileText,
  FileUser,
} from "lucide-react";
import AppLogo from "@/components/ui/AppLogo";
import Link from "next/link";

const features = [
  {
    id: "af-chat",
    icon: MessageSquare,
    label: "AI Chat",
    desc: "GPT-4o powered conversations",
  },
  {
    id: "af-image",
    icon: Image,
    label: "Image Generator",
    desc: "DALL-E 3 & Stable Diffusion",
  },
  {
    id: "af-content",
    icon: FileText,
    label: "Content Writer",
    desc: "Blog, email, social copy",
  },
  {
    id: "af-code",
    icon: Code2,
    label: "Code Generator",
    desc: "40+ programming languages",
  },
  {
    id: "af-resume",
    icon: FileUser,
    label: "Resume Builder",
    desc: "ATS-optimized templates",
  },
];

export default function AuthScreen() {
  const [activeTab, setActiveTab] = useState("login");

  return (
    <div className="min-h-screen bg-background flex">
      <div className="hidden lg:flex lg:w-[45%] xl:w-[50%] flex-col relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-accent/10" />

          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px]" />

          <div className="absolute bottom-1/4 left-1/4 w-[300px] h-[300px] bg-accent/15 rounded-full blur-[80px]" />

          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        <div className="relative flex flex-col h-full p-10 xl:p-14">
          <Link href="/" className="flex items-center gap-2.5 mb-12">
            <AppLogo size={36} />
            <span className="font-bold text-xl text-foreground">NexusAI</span>
          </Link>

          <div className="mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <Sparkles size={12} className="text-primary" />
              <span className="text-xs font-semibold text-primary">
                7-day Pro trial — no card required
              </span>
            </div>

            <h1 className="text-3xl xl:text-4xl font-extrabold text-foreground leading-tight mb-3">
              Your AI creative suite
              <br />
              <span className="gradient-text">starts here</span>
            </h1>

            <p className="text-muted-foreground text-sm leading-relaxed">
              Join 12,400+ creators generating content, code, images, and more —
              all from one workspace.
            </p>
          </div>

          <div className="space-y-3 flex-1">
            {features.map((feat) => {
              const FeatureIcon = feat.icon;

              return (
                <div
                  key={feat.id}
                  className="flex items-center gap-3 p-3.5 rounded-xl glass border border-border/50"
                >
                  <div className="w-9 h-9 rounded-lg bg-primary/15 flex items-center justify-center flex-shrink-0">
                    <FeatureIcon size={16} className="text-primary" />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {feat.label}
                    </p>

                    <p className="text-xs text-muted-foreground">{feat.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 grid grid-cols-3 gap-4">
            {[
              {
                id: "stat-users",
                value: "12.4K+",
                label: "Creators",
              },
              {
                id: "stat-gens",
                value: "2M+",
                label: "Generations",
              },
              {
                id: "stat-rating",
                value: "4.9★",
                label: "Rating",
              },
            ].map((stat) => (
              <div key={stat.id} className="text-center">
                <p className="text-xl font-bold text-foreground font-mono-data">
                  {stat.value}
                </p>

                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-6 lg:p-10 overflow-y-auto">
        <Link href="/" className="flex items-center gap-2 mb-8 lg:hidden">
          <AppLogo size={28} />
          <span className="font-bold text-lg text-foreground">NexusAI</span>
        </Link>

        <div className="w-full max-w-md">
          <div className="flex p-1 rounded-xl bg-muted border border-border mb-7">
            <button
              onClick={() => setActiveTab("login")}
              className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${
                activeTab === "login"
                  ? "bg-card text-foreground shadow-card"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Sign In
            </button>

            <button
              onClick={() => setActiveTab("signup")}
              className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${
                activeTab === "signup"
                  ? "bg-card text-foreground shadow-card"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Create Account
            </button>
          </div>

          {activeTab === "login" ? (
            <LoginForm onSwitchToSignup={() => setActiveTab("signup")} />
          ) : (
            <SignupForm onSwitchToLogin={() => setActiveTab("login")} />
          )}
        </div>
      </div>
    </div>
  );
}
