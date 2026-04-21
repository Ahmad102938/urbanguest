"use client";

import {
  BellRing,
  CircleDollarSign,
  CreditCard,
  FileSignature,
  LayoutDashboard,
  LineChart,
} from "lucide-react";
import AnimatedCard from "@/components/shared/AnimatedCard";
import SectionHeading from "@/components/shared/SectionHeading";

const features = [
  {
    icon: BellRing,
    title: "Automated Rent Reminders",
    description:
      "SMS and email alerts sent 3 days before, 1 day before, and on the due date. Tenants always know what's due — you never have to ask.",
  },
  {
    icon: CircleDollarSign,
    title: "Late Fee Automation",
    description:
      "Configure a grace period and a fee rule once. The system applies late fees automatically — no awkward conversations required.",
  },
  {
    icon: CreditCard,
    title: "Payment Gateway",
    description:
      "Razorpay and UPI integration for one-click tenant payments. Funds settle directly to your account, with receipts generated instantly.",
  },
  {
    icon: FileSignature,
    title: "Lease Management",
    description:
      "Digital lease storage, renewal alerts, and document uploads. Every agreement is versioned, searchable, and a tap away.",
  },
  {
    icon: LayoutDashboard,
    title: "Multi-Property Dashboard",
    description:
      "Manage unlimited units from a single login. Switch between properties, drill into a specific tenant, or see the full portfolio at once.",
  },
  {
    icon: LineChart,
    title: "Reports & Analytics",
    description:
      "Monthly income statements, occupancy rates, and pending dues — exportable as PDF or CSV. Know exactly how your portfolio is performing.",
  },
];

export default function FeatureGrid() {
  return (
    <section id="features" className="container-page py-20 md:py-28">
      <SectionHeading
        eyebrow="Built-In Features"
        title="Everything a landlord actually needs."
        description="No bloated modules. No per-feature pricing. Just the tools you'll use every month to run your rentals cleanly."
      />

      <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {features.map((f, i) => {
          const Icon = f.icon;
          return (
            <AnimatedCard key={f.title} delay={i * 0.06}>
              <div className="flex h-full flex-col rounded-2xl border border-hairline bg-surface p-7 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-card">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-terracotta/10 text-terracotta">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="display mt-5 text-xl text-charcoal">{f.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {f.description}
                </p>
              </div>
            </AnimatedCard>
          );
        })}
      </div>
    </section>
  );
}
