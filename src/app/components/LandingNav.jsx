"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import AppLogo from "@/components/ui/AppLogo";
import { Menu, X, Sparkles } from "lucide-react";

const navLinks = [
  { id: "nav-features", label: "Features", href: "#features" },
  { id: "nav-tools", label: "AI Tools", href: "#tools" },
  { id: "nav-pricing", label: "Pricing", href: "#pricing" },
  { id: "nav-faq", label: "FAQ", href: "#faq" },
];

export default function LandingNav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <AppLogo size={32} />
            <span className="font-bold text-lg text-foreground group-hover:text-primary transition-colors">
              NexusAI
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className="px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-muted/40"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop Buttons */}
          <div className="hidden md:flex items-center gap-2">
            <Link
              href="/sign-up-login-screen"
              className="px-4 py-1.5 text-sm font-medium btn-ghost rounded-lg"
            >
              Sign in
            </Link>

            <Link
              href="/sign-up-login-screen"
              className="px-4 py-1.5 text-sm font-semibold btn-primary rounded-lg flex items-center gap-1.5"
            >
              <Sparkles size={14} />
              Get Started Free
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle mobile menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-border py-3 fade-in">
            {navLinks.map((link) => (
              <a
                key={`mobile-${link.id}`}
                href={link.href}
                className="block px-3 py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/40 rounded-lg transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}

            <div className="flex flex-col gap-2 mt-3 pt-3 border-t border-border">
              <Link
                href="/sign-up-login-screen"
                className="px-4 py-2 text-sm font-medium btn-ghost rounded-lg text-center"
              >
                Sign in
              </Link>

              <Link
                href="/sign-up-login-screen"
                className="px-4 py-2 text-sm font-semibold btn-primary rounded-lg text-center"
              >
                Get Started Free
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
