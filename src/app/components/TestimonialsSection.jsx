"use client";

import React from "react";
import { Star } from "lucide-react";

const testimonials = [
  {
    id: "testimonial-001",
    name: "Priya Sharma",
    role: "Senior Content Strategist",
    company: "Growthlab",
    avatar: "PS",
    avatarColor: "from-violet-500 to-purple-600",
    rating: 5,
    text: "NexusAI cut my content production time by 70%. I used to spend 4 hours on a blog post — now I have a solid draft in 15 minutes that I just refine. The quality is genuinely impressive.",
  },
  {
    id: "testimonial-002",
    name: "Marcus Chen",
    role: "Full-Stack Engineer",
    company: "Stackforge",
    avatar: "MC",
    avatarColor: "from-cyan-500 to-blue-600",
    rating: 5,
    text: "The code generator is the real deal. It understands context, writes clean TypeScript, and the explanations help me actually learn. I use it for boilerplate and it saves me hours every week.",
  },
  {
    id: "testimonial-003",
    name: "Aisha Okonkwo",
    role: "Freelance Designer & Brand Consultant",
    company: "Independent",
    avatar: "AO",
    avatarColor: "from-emerald-500 to-teal-600",
    rating: 5,
    text: "I generate client mood boards and social content in NexusAI. The image generator understands style references better than anything else I've tried. My clients think I have a whole creative team.",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-primary/10 rounded-full blur-[100px] opacity-30" />
      </div>

      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-extrabold text-foreground mb-4">
            Loved by <span className="gradient-text">12,400+ creators</span>
          </h2>

          <p className="text-lg text-muted-foreground">
            Real results from real users.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="p-6 rounded-2xl bg-card border border-border card-hover flex flex-col"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star
                    key={`${t.id}-star-${i}`}
                    size={14}
                    className="fill-amber-400 text-amber-400"
                  />
                ))}
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-5">
                &ldquo;{t.text}&rdquo;
              </p>

              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.avatarColor} flex items-center justify-center text-xs font-bold text-white flex-shrink-0`}
                >
                  {t.avatar}
                </div>

                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {t.name}
                  </p>

                  <p className="text-xs text-muted-foreground">
                    {t.role} · {t.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
