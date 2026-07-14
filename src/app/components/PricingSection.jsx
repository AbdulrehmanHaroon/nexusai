"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Zap, Sparkles, Building2 } from "lucide-react";

const plans = [
  {
    id: "plan-free",
    name: "Free",
    icon: Zap,
    price: { monthly: 0, annual: 0 },
    desc: "Perfect for trying out NexusAI",
    credits: "500 credits/month",
    cta: "Start Free",
    ctaVariant: "ghost",
    highlight: false,
    features: [
      "500 AI credits/month",
      "GPT-3.5 Turbo access",
      "AI Chat (20 msgs/day)",
      "Basic image generation",
      "Content Writer (5 docs)",
      "Code Generator",
      "1 resume template",
      "Community support",
    ],
  },
  {
    id: "plan-pro",
    name: "Pro",
    icon: Sparkles,
    price: { monthly: 29, annual: 19 },
    desc: "For serious creators and teams",
    credits: "10,000 credits/month",
    cta: "Start Pro Trial",
    ctaVariant: "primary",
    highlight: true,
    badge: "Most Popular",
    features: [
      "10,000 AI credits/month",
      "GPT-4o + Claude 3.5 access",
      "Unlimited AI Chat",
      "DALL-E 3 image generation",
      "Unlimited content writing",
      "Advanced code generation",
      "All resume templates",
      "API access (100K req/mo)",
      "Priority support",
      "History & search",
    ],
  },
  {
    id: "plan-enterprise",
    name: "Enterprise",
    icon: Building2,
    price: { monthly: 99, annual: 79 },
    desc: "For teams and organizations",
    credits: "Unlimited credits",
    cta: "Contact Sales",
    ctaVariant: "ghost",
    highlight: false,
    features: [
      "Unlimited AI credits",
      "All models including Gemini Ultra",
      "Custom fine-tuned models",
      "Dedicated infrastructure",
      "SSO & SAML integration",
      "SOC 2 compliance",
      "API access (1M req/mo)",
      "Custom integrations",
      "SLA guarantee (99.9%)",
      "Dedicated account manager",
    ],
  },
];

export default function PricingSection() {
  const [annual, setAnnual] = useState(false);

  return (
    <section id="pricing" className="py-24 relative">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-4">
            <span className="text-xs font-semibold text-primary">
              Simple Pricing
            </span>
          </div>

          <h2 className="text-4xl lg:text-5xl font-extrabold text-foreground mb-4">
            Start free, <span className="gradient-text">scale as you grow</span>
          </h2>

          <p className="text-lg text-muted-foreground mb-8">
            No hidden fees. Cancel anytime.
          </p>

          <div className="inline-flex items-center gap-3 p-1 rounded-xl bg-muted border border-border">
            <button
              onClick={() => setAnnual(false)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                !annual
                  ? "bg-card text-foreground shadow-card"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Monthly
            </button>

            <button
              onClick={() => setAnnual(true)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                annual
                  ? "bg-card text-foreground shadow-card"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Annual
              <span className="text-xs font-semibold text-emerald-400 bg-emerald-400/10 px-1.5 py-0.5 rounded-md">
                Save 34%
              </span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {plans.map((plan) => {
            const PlanIcon = plan.icon;
            const price = annual ? plan.price.annual : plan.price.monthly;

            return (
              <div
                key={plan.id}
                className={`relative p-6 rounded-2xl border transition-all duration-200 ${
                  plan.highlight
                    ? "bg-gradient-to-b from-primary/10 to-card border-primary/40 shadow-glow-primary scale-105"
                    : "bg-card border-border card-hover"
                }`}
              >
                {plan.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gradient-to-r from-primary to-accent text-xs font-bold text-white whitespace-nowrap">
                    {plan.badge}
                  </div>
                )}

                <div className="flex items-center gap-3 mb-4">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      plan.highlight ? "bg-primary/20" : "bg-muted"
                    }`}
                  >
                    <PlanIcon
                      size={18}
                      className={
                        plan.highlight
                          ? "text-primary"
                          : "text-muted-foreground"
                      }
                    />
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-foreground">
                      {plan.name}
                    </h3>
                    <p className="text-xs text-muted-foreground">{plan.desc}</p>
                  </div>
                </div>

                <div className="mb-6">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-extrabold text-foreground font-mono-data">
                      ${price}
                    </span>
                    <span className="text-muted-foreground text-sm">/mo</span>
                  </div>

                  {annual && price > 0 && (
                    <p className="text-xs text-emerald-400 mt-1">
                      Billed ${price * 12}/year — save $
                      {(plan.price.monthly - price) * 12}/yr
                    </p>
                  )}

                  <p className="text-xs text-muted-foreground mt-1">
                    {plan.credits}
                  </p>
                </div>

                <Link
                  href="/sign-up-login-screen"
                  className={`block w-full text-center py-2.5 px-4 rounded-xl text-sm font-semibold mb-6 transition-all duration-150 active:scale-97 ${
                    plan.ctaVariant === "primary" ? "btn-primary" : "btn-ghost"
                  }`}
                >
                  {plan.cta}
                </Link>

                <ul className="space-y-2.5">
                  {plan.features.map((feature, i) => (
                    <li
                      key={`${plan.id}-feat-${i}`}
                      className="flex items-start gap-2.5"
                    >
                      <Check
                        size={14}
                        className={`mt-0.5 flex-shrink-0 ${
                          plan.highlight ? "text-primary" : "text-emerald-400"
                        }`}
                      />

                      <span className="text-sm text-muted-foreground">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
