import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Bed,
  ShieldCheck,
  Sparkles,
  Wifi,
  ParkingSquare,
  MapPin,
} from "lucide-react";
import SectionHeading from "@/components/shared/SectionHeading";
import AnimatedCard from "@/components/shared/AnimatedCard";
import CTABanner from "@/components/home/CTABanner";

export const metadata: Metadata = {
  title: "Lodging & Stays — UrbanGuest",
  description:
    "Premium furnished flats and lodges across Magarpatta, Hadapsar, Kharadi, and Viman Nagar. Short and long-term stays in Pune.",
};

const areas = [
  { name: "Magarpatta", note: "Walkable to Cybercity" },
  { name: "Hadapsar", note: "Amanora and Seasons Mall nearby" },
  { name: "Kharadi", note: "EON IT Park and World Trade Center" },
  { name: "Viman Nagar", note: "Airport-adjacent, Phoenix Mall" },
];

const amenities = [
  { icon: Bed, label: "Furnished Rooms" },
  { icon: Wifi, label: "High-Speed Wi-Fi" },
  { icon: ShieldCheck, label: "24/7 Security" },
  { icon: Sparkles, label: "Housekeeping" },
  { icon: ParkingSquare, label: "Parking" },
];

export default function LodgingPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 dot-bg opacity-60" aria-hidden />
        <div className="container-page relative pb-12 pt-10 sm:pt-14 md:pb-20 md:pt-24">
          <div className="inline-flex items-center gap-2 rounded-full border border-hairline bg-white px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-charcoal/70">
            <span className="h-1.5 w-1.5 rounded-full bg-terracotta" />
            Lodging & Bedding
          </div>
          <h1 className="display mt-6 max-w-4xl text-[2.5rem] leading-[1.02] text-charcoal sm:text-5xl md:text-6xl lg:text-7xl">
            Premium Stays Across <span className="text-terracotta">Pune.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
            Furnished flats, PG-style lodges, and corporate stays — short term
            or long term. Every property is personally inspected, clean, and
            ready to move into the day you land in Pune.
          </p>
        </div>
      </section>

      {/* Areas */}
      <section className="container-page py-16 md:py-20">
        <SectionHeading
          eyebrow="Where We Operate"
          title="Neighborhoods we know inside-out."
          description="Twelve years in Pune real estate means we know which buildings are worth the rent — and which to skip."
        />

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {areas.map((area, i) => (
            <AnimatedCard key={area.name} delay={i * 0.06}>
              <div className="flex h-full flex-col rounded-2xl border border-hairline bg-surface p-6 shadow-soft">
                <div className="flex items-center gap-2 text-terracotta">
                  <MapPin className="h-4 w-4" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em]">
                    Pune
                  </span>
                </div>
                <h3 className="display mt-3 text-xl text-charcoal">{area.name}</h3>
                <p className="mt-2 text-sm text-muted">{area.note}</p>
              </div>
            </AnimatedCard>
          ))}
        </div>
      </section>

      {/* Amenities */}
      <section className="bg-warmwhite">
        <div className="container-page py-16 md:py-24">
          <SectionHeading
            eyebrow="Standard Amenities"
            title="Everything included. Nothing tacked on."
            description="These come standard across every UrbanGuest stay — not a paid add-on."
          />

          <div className="mt-12 grid gap-3 sm:grid-cols-2 md:grid-cols-5">
            {amenities.map((a, i) => {
              const Icon = a.icon;
              return (
                <AnimatedCard key={a.label} delay={i * 0.05}>
                  <div className="flex h-full items-center gap-3 rounded-2xl border border-hairline bg-surface px-5 py-5 shadow-soft">
                    <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-terracotta/10 text-terracotta">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-sm font-medium text-charcoal">
                      {a.label}
                    </span>
                  </div>
                </AnimatedCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Listings Portal CTA */}
      <section className="container-page py-20 md:py-28">
        <div className="relative overflow-hidden rounded-3xl border border-hairline bg-surface p-6 shadow-card sm:p-10 md:p-16">
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, rgba(28,28,30,0.9) 1px, transparent 0)",
              backgroundSize: "22px 22px",
            }}
            aria-hidden
          />
          <div className="relative grid items-center gap-10 md:grid-cols-12">
            <div className="md:col-span-7">
              <span className="eyebrow">Browse Listings</span>
              <h2 className="display mt-3 text-3xl leading-tight text-charcoal md:text-5xl">
                All listings are available on our dedicated portal.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted md:text-lg">
                This page is our promise — the actual flats, photos, prices,
                and availability live on our listings site. Updated daily.
              </p>
            </div>
            <div className="md:col-span-5 md:justify-self-end">
              <a
                href="https://urbanguest.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-terracotta px-7 py-4 font-medium text-white shadow-soft transition-transform hover:-translate-y-0.5 hover:bg-terracotta-dark"
              >
                Visit urbanguest.in
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <p className="mt-4 text-center text-xs text-muted md:text-left">
                Opens in a new tab · Updated daily
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
