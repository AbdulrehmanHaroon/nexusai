"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  // Tera poora faqs array same rahega.
];

export default function FAQSection() {
  const [openId, setOpenId] = useState("faq-001");

  return (
    <section id="faq" className="py-24 relative">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-extrabold text-foreground mb-4">
            Frequently asked <span className="gradient-text">questions</span>
          </h2>

          <p className="text-lg text-muted-foreground">
            Everything you need to know about NexusAI.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-2">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;

            return (
              <div
                key={faq.id}
                className={`rounded-xl border transition-all duration-200 ${
                  isOpen
                    ? "bg-primary/5 border-primary/30"
                    : "bg-card border-border hover:border-primary/20"
                }`}
              >
                <button
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                  aria-expanded={isOpen}
                >
                  <span
                    className={`text-sm font-semibold ${
                      isOpen ? "text-primary" : "text-foreground"
                    }`}
                  >
                    {faq.q}
                  </span>

                  <ChevronDown
                    size={16}
                    className={`flex-shrink-0 text-muted-foreground transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-primary" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-4 fade-in">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
