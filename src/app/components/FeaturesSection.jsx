import React from "react";
import { Zap, Shield, Globe, Cpu, Layers, RefreshCw } from "lucide-react";

const features = [
  // Tera poora features array same rahega.
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-0 top-1/2 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[100px] opacity-30" />
      </div>

      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-4">
            <span className="text-xs font-semibold text-primary">
              Why NexusAI
            </span>
          </div>

          <h2 className="text-4xl lg:text-5xl font-extrabold text-foreground mb-4">
            Built for speed,
            <br />
            <span className="gradient-text">designed for creators</span>
          </h2>

          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Every feature is crafted to maximize your creative output while
            minimizing friction.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature) => {
            const FeatureIcon = feature.icon;

            return (
              <div
                key={feature.id}
                className="p-6 rounded-2xl bg-card border border-border card-hover group"
              >
                <div
                  className={`w-11 h-11 rounded-xl ${feature.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200`}
                >
                  <FeatureIcon size={20} className={feature.color} />
                </div>

                <h3 className="text-base font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>

                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
