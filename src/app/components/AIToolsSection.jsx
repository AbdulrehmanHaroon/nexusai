"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  MessageSquare,
  Image,
  FileText,
  Code2,
  FileUser,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const tools = [
  {
    id: "tool-chat",
    label: "AI Chat",
    tagline: "Chat with advanced AI models",
    desc: "Ask questions, brainstorm ideas, and get instant intelligent answers.",
    icon: MessageSquare,
    color: "from-blue-500 to-cyan-500",
    preview: (
      <div className="space-y-3">
        <div className="bg-card p-3 rounded-lg text-sm">
          👤 Explain quantum computing simply
        </div>
        <div className="bg-primary/10 p-3 rounded-lg text-sm">
          🤖 Quantum computing uses quantum mechanics to process information...
        </div>
      </div>
    ),
  },

  {
    id: "tool-image",
    label: "AI Image",
    tagline: "Generate stunning visuals",
    desc: "Create professional images using powerful AI generation models.",
    icon: Image,
    color: "from-purple-500 to-pink-500",
    preview: (
      <div className="h-40 flex items-center justify-center rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20">
        AI Image Preview
      </div>
    ),
  },

  {
    id: "tool-writing",
    label: "AI Writer",
    tagline: "Create content faster",
    desc: "Generate blogs, emails, marketing copy and documents.",
    icon: FileText,
    color: "from-green-500 to-emerald-500",
    preview: (
      <div className="bg-card p-4 rounded-xl text-sm">
        AI generated content preview...
      </div>
    ),
  },

  {
    id: "tool-code",
    label: "AI Code",
    tagline: "Build software faster",
    desc: "Generate, debug and improve your code with AI assistance.",
    icon: Code2,
    color: "from-orange-500 to-red-500",
    preview: (
      <pre className="text-xs">
        {`function hello(){
  return "AI Code";
}`}
      </pre>
    ),
  },

  {
    id: "tool-resume",
    label: "AI Resume",
    tagline: "Build better resumes",
    desc: "Create professional resumes optimized for recruiters.",
    icon: FileUser,
    color: "from-indigo-500 to-blue-500",
    preview: (
      <div className="bg-card p-4 rounded-xl text-sm">
        Resume Builder Preview
      </div>
    ),
  },
];

export default function AIToolsSection() {
  const [activeToolId, setActiveToolId] = useState("tool-chat");

  const activeTool = tools.find((tool) => tool.id === activeToolId) || tools[0];

  const ActiveIcon = activeTool.icon;

  return (
    <section id="tools" className="py-24 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute right-0 top-1/2 w-[400px] h-[400px] bg-accent/10 rounded-full blur-[100px] opacity-30" />
      </div>

      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 mb-4">
            <Sparkles size={12} className="text-accent" />
            <span className="text-xs font-semibold text-accent">
              AI Tool Suite
            </span>
          </div>

          <h2 className="text-4xl lg:text-5xl font-extrabold text-foreground mb-4">
            Every AI tool you need,
            <br />
            <span className="gradient-text">in one workspace</span>
          </h2>

          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Stop juggling 6 different apps. NexusAI brings them all together.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-6">
          {/* Tool Selector */}
          <div className="lg:col-span-2 flex flex-col gap-2">
            {tools.map((tool) => {
              const ToolIcon = tool.icon;
              const isActive = tool.id === activeToolId;

              return (
                <button
                  key={tool.id}
                  onClick={() => setActiveToolId(tool.id)}
                  className={`flex items-start gap-3 p-4 rounded-xl border text-left transition-all duration-200 ${
                    isActive
                      ? "bg-primary/10 border-primary/40 shadow-glow-primary"
                      : "bg-card border-border hover:border-primary/20 hover:bg-muted/40"
                  }`}
                >
                  <div
                    className={`w-9 h-9 rounded-lg bg-gradient-to-br ${tool.color} flex items-center justify-center flex-shrink-0`}
                  >
                    <ToolIcon size={16} className="text-white" />
                  </div>

                  <div>
                    <p
                      className={`text-sm font-semibold ${
                        isActive ? "text-primary" : "text-foreground"
                      }`}
                    >
                      {tool.label}
                    </p>

                    <p className="text-xs text-muted-foreground mt-0.5">
                      {tool.tagline}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Preview */}
          <div className="lg:col-span-3">
            <div className="h-full glass rounded-2xl border border-border p-6 flex flex-col">
              <div className="flex items-center gap-3 mb-4">
                <div
                  className={`w-10 h-10 rounded-xl bg-gradient-to-br ${activeTool.color} flex items-center justify-center`}
                >
                  <ActiveIcon size={18} className="text-white" />
                </div>

                <div>
                  <h3 className="text-base font-semibold text-foreground">
                    {activeTool.label}
                  </h3>

                  <p className="text-xs text-muted-foreground">
                    {activeTool.tagline}
                  </p>
                </div>
              </div>

              <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                {activeTool.desc}
              </p>

              <div className="flex-1 bg-secondary/50 rounded-xl border border-border p-4 mb-6">
                {activeTool.preview}
              </div>

              <Link
                href="/sign-up-login-screen"
                className="inline-flex items-center gap-2 px-4 py-2.5 btn-primary rounded-xl text-sm font-semibold w-full justify-center"
              >
                Try {activeTool.label}
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
