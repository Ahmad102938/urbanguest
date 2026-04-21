"use client";

import Link from "next/link";
import { ArrowUpRight, Building2, BedDouble, KeyRound } from "lucide-react";
import AnimatedCard from "@/components/shared/AnimatedCard";
import SectionHeading from "@/components/shared/SectionHeading";

const services = [
  {
    icon: KeyRound,
    title: "Rental Management System",
    description:
      "A modern SaaS platform for landlords: automated rent collection, late fees, and tenant dashboards.",
    href: "/rental-management",
    internal: true,
  },
  {
    icon: BedDouble,
    title: "Lodging & Stays",
    description:
      "Furnished flats and premium lodges across Magarpatta, Hadapsar, Kharadi and Viman Nagar.",
    href: "/lodging",
    internal: true,
  },
  {
    icon: Building2,
    title: "Real Estate Advisory",
    description:
      "Twelve years of Pune-specific experience helping owners and investors make confident decisions.",
    href: "/contact",
    internal: true,
  },
];

export default function ServicesOverview() {
  return (
    <section className="container-page py-16 md:py-24 lg:py-28">
      <SectionHeading
        eyebrow="What We Do"
        title="Three services. One trusted partner."
        description="From day-to-day rent collection to finding your next home in Pune — UrbanGuest handles the full lifecycle of modern living."
      />

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {services.map((service, i) => {
          const Icon = service.icon;
          return (
            <AnimatedCard key={service.title} delay={i * 0.1}>
              <div className="group flex h-full flex-col rounded-2xl border border-hairline bg-surface p-6 shadow-soft transition-all hover:-translate-y-1 hover:shadow-card sm:p-8">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-terracotta/10 text-terracotta">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="display mt-6 text-2xl text-charcoal">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {service.description}
                </p>
                <div className="mt-auto pt-8">
                  <Link
                    href={service.href}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-terracotta transition-colors group-hover:text-terracotta-dark"
                  >
                    Learn More
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </div>
            </AnimatedCard>
          );
        })}
      </div>
    </section>
  );
}
