"use client";

import AnimatedCard from "@/components/shared/AnimatedCard";
import SectionHeading from "@/components/shared/SectionHeading";

const steps = [
  {
    title: "Add your properties and tenants",
    description:
      "Import units, upload leases, and invite tenants via SMS. Takes about 10 minutes for a small portfolio.",
  },
  {
    title: "Set rent dates, late fees, and notifications",
    description:
      "Configure due dates, grace periods, and reminder cadence per property. Defaults work for most, but everything is customizable.",
  },
  {
    title: "Collect payments automatically",
    description:
      "Tenants pay via UPI or card. You get notified on every transaction, and your reports update in real time.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-warmwhite">
      <div className="container-page py-20 md:py-28">
        <SectionHeading
          eyebrow="How It Works"
          title="Three steps. One calm month-end."
          description="Getting started is quick. Staying set up is automatic."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map((step, i) => (
            <AnimatedCard key={step.title} delay={i * 0.1}>
              <div className="relative flex h-full flex-col rounded-2xl border border-hairline bg-surface p-6 shadow-soft sm:p-8">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-terracotta">
                  Step {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="display mt-4 text-2xl leading-tight text-charcoal">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {step.description}
                </p>
              </div>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </section>
  );
}
