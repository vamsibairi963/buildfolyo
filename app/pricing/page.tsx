"use client";

import { useState } from "react";
import { Check, Sparkles } from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function PricingPage() {
  const [isAnnual, setIsAnnual] = useState(true);

  const plans = [
    {
      name: "Basic",
      description: "Perfect for getting started and building your online presence.",
      monthlyPrice: "0",
      annualPrice: "0",
      buttonText: "Get Started Free",
      buttonVariant: "outline",
      features: [
        "1 Standard Template (Modern)",
        "Basic Analytics (Total Views)",
        "devdeck.com/username URL",
        "Community Support",
      ],
      notIncluded: [
        "Premium Templates (Bento, SaaS)",
        "Advanced Analytics (Unique, Clicks)",
        "Custom Domain Support",
        "Remove DevDeck Branding",
      ],
    },
    {
      name: "Pro",
      description: "Everything you need to stand out and land your dream role.",
      monthlyPrice: "9",
      annualPrice: "5", // $60/year
      buttonText: "Upgrade to Pro",
      buttonVariant: "solid",
      isPopular: true,
      features: [
        "All Premium Templates",
        "Advanced Analytics Engine",
        "Custom Domain Support",
        "Remove DevDeck Branding",
        "Priority Email Support",
        "SEO Optimization Tools",
      ],
      notIncluded: [],
    },
    {
      name: "Lifetime",
      description: "A one-time payment for forever access to all current and future features.",
      monthlyPrice: "99",
      annualPrice: "99",
      buttonText: "Get Lifetime Access",
      buttonVariant: "outline",
      features: [
        "Everything in Pro",
        "One-time payment, no subscriptions",
        "Early access to new templates",
        "Direct 1-on-1 setup support",
        "Feature request priority",
      ],
      notIncluded: [],
    },
  ];

  return (
    <>
    
    
    <div className="min-h-screen bg-black text-white py-20 px-4 relative overflow-hidden">
      <Navbar />
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-violet-600/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-6">
            Simple, transparent pricing
          </h1>
          <p className="text-lg text-zinc-400">
            Choose the perfect plan for your career stage. Build your portfolio for free, and upgrade when you need professional power.
          </p>
        </div>

        {/* Monthly / Annual Toggle */}
        <div className="flex justify-center mb-16">
          <div className="bg-zinc-900 p-1 rounded-full flex items-center border border-zinc-800">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                !isAnnual ? "bg-zinc-800 text-white shadow-sm" : "text-zinc-400 hover:text-white"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                isAnnual ? "bg-violet-600 text-white shadow-sm" : "text-zinc-400 hover:text-white"
              }`}
            >
              Annually <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded-full">Save 40%</span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-3xl p-8 transition-all duration-300 ${
                plan.isPopular
                  ? "bg-zinc-900 border-2 border-violet-500 shadow-2xl shadow-violet-500/20 md:-translate-y-4"
                  : "bg-zinc-900/50 border border-zinc-800 hover:border-zinc-700"
              }`}
            >
              {plan.isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-violet-500 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                  <Sparkles size={12} /> Most Popular
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                <p className="text-sm text-zinc-400 h-10">{plan.description}</p>
              </div>

              <div className="mb-8 flex items-baseline gap-2">
                <span className="text-4xl font-black">
                  ${isAnnual ? plan.annualPrice : plan.monthlyPrice}
                </span>
                {plan.name !== "Lifetime" && plan.monthlyPrice !== "0" && (
                  <span className="text-zinc-400 text-sm">/mo</span>
                )}
                {plan.monthlyPrice === "0" && (
                  <span className="text-zinc-400 text-sm">forever</span>
                )}
              </div>

              <button
                className={`w-full py-3 rounded-xl font-bold mb-8 transition-all ${
                  plan.buttonVariant === "solid"
                    ? "bg-violet-600 hover:bg-violet-500 text-white"
                    : "bg-zinc-800 hover:bg-zinc-700 text-white"
                }`}
              >
                {plan.buttonText}
              </button>

              <div className="space-y-4">
                <p className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Features</p>
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3 text-sm text-zinc-300">
                    <Check size={18} className="text-violet-500 shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
                
                {plan.notIncluded && plan.notIncluded.length > 0 && (
                  <div className="pt-4 space-y-4 opacity-50">
                    {plan.notIncluded.map((feature) => (
                      <div key={feature} className="flex items-start gap-3 text-sm text-zinc-500">
                        <div className="w-[18px] flex justify-center shrink-0">-</div>
                        <span className="line-through">{feature}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
    </>
  );
}