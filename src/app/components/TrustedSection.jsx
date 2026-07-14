"use client";

import React from "react";

const companies = [
  { id: "company-vercel", name: "Vercel" },
  { id: "company-stripe", name: "Stripe" },
  { id: "company-linear", name: "Linear" },
  { id: "company-notion", name: "Notion" },
  { id: "company-figma", name: "Figma" },
  { id: "company-github", name: "GitHub" },
];

export default function TrustedSection() {
  return (
    <section className="py-16 border-y border-border relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-background via-card/30 to-background pointer-events-none" />

      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-medium text-muted-foreground mb-8 uppercase tracking-widest">
          Trusted by teams at world-class companies
        </p>

        <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-14">
          {companies.map((company) => (
            <div
              key={company.id}
              className="text-muted-foreground/40 hover:text-muted-foreground/70 transition-colors duration-300 text-xl font-bold tracking-tight select-none"
            >
              {company.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
