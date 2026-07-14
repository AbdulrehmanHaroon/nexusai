"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Eye, EyeOff, Loader2, GitBranch, Globe, Check } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function SignupForm({ onSwitchToLogin }) {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const passwordValue = watch("password", "");

  const passwordStrength = (() => {
    if (!passwordValue) return 0;

    let score = 0;

    if (passwordValue.length >= 8) score++;
    if (/[A-Z]/.test(passwordValue)) score++;
    if (/[0-9]/.test(passwordValue)) score++;
    if (/[^A-Za-z0-9]/.test(passwordValue)) score++;

    return score;
  })();

  const strengthColors = [
    "bg-red-500",
    "bg-amber-500",
    "bg-yellow-400",
    "bg-emerald-500",
  ];

  const strengthLabels = ["Weak", "Fair", "Good", "Strong"];

  const onSubmit = async (data) => {
    setIsLoading(true);

    await new Promise((r) => setTimeout(r, 1400));

    toast.success("Account created! Welcome to NexusAI 🎉");

    router.push("/dashboard");
  };

  return (
    <div className="fade-in">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-1">
          Create your account
        </h2>

        <p className="text-sm text-muted-foreground">
          Start your 7-day Pro trial — no credit card needed
        </p>
      </div>

      {/* Social Auth */}

      <div className="grid grid-cols-2 gap-3 mb-6">
        <button
          type="button"
          className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl btn-ghost text-sm font-medium"
          onClick={() => toast.info("Google OAuth — connect backend")}
        >
          <Globe size={16} />
          Google
        </button>

        <button
          type="button"
          className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl btn-ghost text-sm font-medium"
          onClick={() => toast.info("GitHub OAuth — connect backend")}
        >
          <GitBranch size={16} />
          GitHub
        </button>
      </div>

      <div className="flex items-center gap-3 mb-6">
        <div className="flex-1 h-px bg-border" />

        <span className="text-xs text-muted-foreground">
          or sign up with email
        </span>

        <div className="flex-1 h-px bg-border" />
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        {/* Name */}

        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">
            Full name
          </label>

          <input
            type="text"
            placeholder="Anika Mehta"
            className={`w-full bg-input border rounded-xl px-4 py-2.5 text-sm ${
              errors.name ? "border-red-500/60" : "border-border"
            }`}
            {...register("name", {
              required: "Full name is required",
              minLength: {
                value: 2,
                message: "Name must be at least 2 characters",
              },
            })}
          />

          {errors.name && (
            <p className="text-xs text-red-400 mt-1">{errors.name.message}</p>
          )}
        </div>

        {/* Email */}

        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">
            Work email
          </label>

          <input
            type="email"
            placeholder="you@company.com"
            className={`w-full bg-input border rounded-xl px-4 py-2.5 text-sm ${
              errors.email ? "border-red-500/60" : "border-border"
            }`}
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /\S+@\S+\.\S+/,
                message: "Enter a valid email address",
              },
            })}
          />

          {errors.email && (
            <p className="text-xs text-red-400 mt-1">{errors.email.message}</p>
          )}
        </div>

        {/* Password */}

        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">
            Password
          </label>

          <p className="text-xs text-muted-foreground mb-1.5">
            Min. 8 characters with uppercase, number, and symbol
          </p>

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Create a strong password"
              className="w-full bg-input border border-border rounded-xl px-4 py-2.5 pr-11 text-sm"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 8,
                  message: "Password must be at least 8 characters",
                },
              })}
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2"
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>

          {errors.password && (
            <p className="text-xs text-red-400 mt-1">
              {errors.password.message}
            </p>
          )}

          {passwordValue && (
            <div className="mt-2">
              <div className="flex gap-1 mb-1">
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className={`h-1 flex-1 rounded-full ${
                      i < passwordStrength
                        ? strengthColors[passwordStrength - 1]
                        : "bg-muted"
                    }`}
                  />
                ))}
              </div>

              <p className="text-xs">
                {strengthLabels[passwordStrength - 1] || "Too short"}
              </p>
            </div>
          )}
        </div>

        {/* Terms */}

        <div>
          <label className="flex gap-2.5 items-start">
            <input
              type="checkbox"
              {...register("terms", {
                required: "You must accept the terms to continue",
              })}
            />

            <span className="text-sm text-muted-foreground">
              I agree to NexusAI's
              <a className="text-primary hover:underline">
                Terms of Service
              </a>{" "}
              and <a className="text-primary hover:underline">Privacy Policy</a>
            </span>
          </label>

          {errors.terms && (
            <p className="text-xs text-red-400 mt-1">{errors.terms.message}</p>
          )}
        </div>

        {/* Submit */}

        <button
          disabled={isLoading}
          className="w-full btn-primary py-2.5 rounded-xl flex justify-center items-center gap-2"
        >
          {isLoading ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Creating account...
            </>
          ) : (
            <>
              <Check size={16} />
              Create Free Account
            </>
          )}
        </button>
      </form>

      <p className="text-center text-sm text-muted-foreground mt-5">
        Already have an account?
        <button
          type="button"
          onClick={onSwitchToLogin}
          className="text-primary ml-1 font-semibold"
        >
          Sign in
        </button>
      </p>
    </div>
  );
}
