"use client";

import { Quote } from "lucide-react";
import AnimatedCard from "@/components/shared/AnimatedCard";
import SectionHeading from "@/components/shared/SectionHeading";

const testimonials = [
  {
    quote:
      "I manage four flats around Magarpatta. Before UrbanGuest, every 5th of the month was spent chasing rent. Now the reminders go out, the payments land in my account, and I get a clean monthly report.",
    name: "Rohan Deshpande",
    role: "Property Owner, Kalyani Nagar",
  },
  {
    quote:
      "Moved from Bangalore for a six-month onsite at Cybercity. UrbanGuest found me a furnished flat within two days — lease was clean, no hidden broker fees.",
    name: "Priya Iyer",
    role: "Tenant, Magarpatta",
  },
  {
    quote:
      "We onboarded our 28-unit building onto UrbanGuest RMS last year. Late payments dropped from 18% to under 3%. The automation just works, and support actually picks up the phone.",
    name: "Amit Kulkarni",
    role: "Building Manager, Hadapsar",
  },
];

export default function Testimonials() {
  return (
    <section className="container-page py-16 md:py-24 lg:py-28">
      <SectionHeading
        eyebrow="Voices from Pune"
        title="Trusted by landlords, tenants, and managers."
        description="Real feedback from people who rely on UrbanGuest every month."
      />

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <AnimatedCard key={t.name} delay={i * 0.08}>
            <figure className="flex h-full flex-col rounded-2xl border border-hairline bg-surface p-6 shadow-soft sm:p-8">
              <Quote className="h-6 w-6 flex-none text-terracotta" />
              <blockquote className="mt-5 text-[15px] leading-relaxed text-charcoal/85">
                {t.quote}
              </blockquote>
              <figcaption className="mt-auto pt-8">
                <p className="font-medium text-charcoal">{t.name}</p>
                <p className="mt-0.5 text-xs text-muted">{t.role}</p>
              </figcaption>
            </figure>
          </AnimatedCard>
        ))}
      </div>
    </section>
  );
}
