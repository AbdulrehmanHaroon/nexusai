import React from "react";
import Link from "next/link";
import AppLogo from "@/components/ui/AppLogo";
import { Share2, GitBranch, Briefcase } from "lucide-react";

const footerLinks = [
  {
    id: "col-product",
    heading: "Product",
    links: [
      { id: "fl-features", label: "Features", href: "#features" },
      { id: "fl-tools", label: "AI Tools", href: "#tools" },
      { id: "fl-pricing", label: "Pricing", href: "#pricing" },
      { id: "fl-changelog", label: "Changelog", href: "#" },
    ],
  },
  {
    id: "col-tools",
    heading: "AI Tools",
    links: [
      { id: "fl-chat", label: "AI Chat", href: "/dashboard" },
      { id: "fl-image", label: "Image Generator", href: "/dashboard" },
      { id: "fl-content", label: "Content Writer", href: "/dashboard" },
      { id: "fl-code", label: "Code Generator", href: "/dashboard" },
      { id: "fl-resume", label: "Resume Builder", href: "/dashboard" },
    ],
  },
  {
    id: "col-company",
    heading: "Company",
    links: [
      { id: "fl-about", label: "About", href: "#" },
      { id: "fl-blog", label: "Blog", href: "#" },
      { id: "fl-careers", label: "Careers", href: "#" },
      { id: "fl-contact", label: "Contact", href: "#" },
    ],
  },
  {
    id: "col-legal",
    heading: "Legal",
    links: [
      { id: "fl-privacy", label: "Privacy Policy", href: "#" },
      { id: "fl-terms", label: "Terms of Service", href: "#" },
      { id: "fl-cookies", label: "Cookie Policy", href: "#" },
      { id: "fl-security", label: "Security", href: "#" },
    ],
  },
];

export default function LandingFooter() {
  return (
    <footer className="border-t border-border bg-card/30">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <AppLogo size={28} />
              <span className="font-bold text-base text-foreground">
                NexusAI
              </span>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              The all-in-one AI productivity suite for creators, developers, and
              teams.
            </p>

            <div className="flex gap-2">
              {[
                { id: "social-twitter", icon: Share2, label: "Twitter" },
                { id: "social-github", icon: GitBranch, label: "GitHub" },
                { id: "social-linkedin", icon: Briefcase, label: "LinkedIn" },
              ].map(({ id, icon: SocialIcon, label }) => (
                <a
                  key={id}
                  href="#"
                  aria-label={label}
                  className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-colors"
                >
                  <SocialIcon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {footerLinks.map((col) => (
            <div key={col.id}>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
                {col.heading}
              </h4>

              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.id}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-border">
          <p className="text-xs text-muted-foreground">
            © 2026 NexusAI, Inc. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              All systems operational
            </span>

            <span className="text-xs text-muted-foreground">v2.4.1</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
