"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import AnimatedCard from "@/components/shared/AnimatedCard";
import SectionHeading from "@/components/shared/SectionHeading";

const tiers = [
  {
    name: "Starter",
    tagline: "Up to 5 units",
    description:
      "For individual landlords just getting started with digital rent collection.",
    features: ["Automated reminders", "UPI & card payments", "Basic reports"],
    featured: false,
  },
  {
    name: "Growth",
    tagline: "Up to 25 units",
    description:
      "For serious portfolio owners managing multiple buildings across Pune.",
    features: [
      "Everything in Starter",
      "Late fee automation",
      "Multi-property dashboard",
      "Priority support",
    ],
    featured: true,
  },
  {
    name: "Enterprise",
    tagline: "Unlimited units",
    description:
      "For property management companies and building societies with custom needs.",
    features: [
      "Everything in Growth",
      "Custom integrations",
      "Dedicated account manager",
      "Onboarding & training",
    ],
    featured: false,
  },
];

export default function PricingTeaser() {
  return (
    <section className="container-page py-20 md:py-28">
      <SectionHeading
        eyebrow="Pricing"
        title="Simple, transparent pricing for every portfolio size."
        description="Pick the tier that fits today — move up anytime as you grow. All plans include automated reminders, payments, and reports."
      />

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {tiers.map((tier, i) => (
          <AnimatedCard key={tier.name} delay={i * 0.08}>
            <div
              className={`relative flex h-full flex-col rounded-2xl border p-6 shadow-soft transition-all hover:-translate-y-1 hover:shadow-card sm:p-8 ${
                tier.featured
                  ? "border-terracotta/40 bg-charcoal text-white"
                  : "border-hairline bg-surface"
              }`}
            >
              {tier.featured && (
                <span className="absolute -top-3 left-8 inline-flex items-center gap-1 rounded-full bg-terracotta px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white">
                  Most Popular
                </span>
              )}

              <div className="flex items-baseline justify-between">
                <h3
                  className={`display text-2xl ${
                    tier.featured ? "text-white" : "text-charcoal"
                  }`}
                >
                  {tier.name}
                </h3>
                <span
                  className={`font-mono text-[11px] uppercase tracking-[0.18em] ${
                    tier.featured ? "text-white/60" : "text-muted"
                  }`}
                >
                  {tier.tagline}
                </span>
              </div>

              <p
                className={`mt-4 text-sm leading-relaxed ${
                  tier.featured ? "text-white/75" : "text-muted"
                }`}
              >
                {tier.description}
              </p>

              <ul className="mt-6 space-y-3 border-t pt-6 text-sm">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <Check
                      className={`mt-0.5 h-4 w-4 flex-none ${
                        tier.featured ? "text-terracotta" : "text-terracotta"
                      }`}
                      strokeWidth={2.5}
                    />
                    <span
                      className={
                        tier.featured ? "text-white/85" : "text-charcoal/85"
                      }
                    >
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              <div
                className={`mt-8 border-t pt-6 ${
                  tier.featured ? "border-white/10" : "border-hairline"
                }`}
              >
                <p
                  className={`text-sm ${
                    tier.featured ? "text-white/85" : "text-charcoal/80"
                  }`}
                >
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-terracotta">
                    Contact for pricing
                  </span>
                </p>
              </div>
            </div>
          </AnimatedCard>
        ))}
      </div>

      <div className="mt-14 flex justify-center">
        <Link href="/contact" className="btn-primary">
          Talk to our team
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
