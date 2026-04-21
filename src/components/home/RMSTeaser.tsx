"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

const features = [
  "Automated rent reminders (SMS + Email)",
  "Late fee enforcement — zero manual effort",
  "Online payment gateway integration",
  "Tenant & lease management dashboard",
  "Multi-property owner support",
  "Real-time analytics and reports",
];

export default function RMSTeaser() {
  return (
    <section className="container-page py-16 md:py-24 lg:py-28">
      <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5"
        >
          <span className="eyebrow">UrbanGuest RMS</span>
          <h2 className="display mt-4 text-4xl leading-[1.05] text-charcoal md:text-5xl">
            Take the chaos out of rent collection.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted md:text-lg">
            Built for Indian landlords managing one flat or fifty. Set your
            rules once, and the system handles reminders, payments, and
            reporting — so you can focus on growing your portfolio.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/rental-management" className="btn-primary">
              See Full Features
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/contact" className="btn-secondary">
              Request a Demo
            </Link>
          </div>
        </motion.div>

        <div className="lg:col-span-7">
          <div className="relative rounded-3xl border border-hairline bg-surface p-6 shadow-card sm:p-8 md:p-10">
            <div className="absolute left-6 top-6 flex gap-1.5 sm:left-8 sm:top-8">
              <span className="h-2.5 w-2.5 rounded-full bg-hairline" />
              <span className="h-2.5 w-2.5 rounded-full bg-hairline" />
              <span className="h-2.5 w-2.5 rounded-full bg-terracotta" />
            </div>
            <p className="ml-14 font-mono text-[10px] uppercase tracking-[0.18em] text-charcoal/50 sm:ml-16 sm:text-[11px]">
              rms.urbanguest / dashboard
            </p>

            <ul className="mt-10 grid gap-3">
              {features.map((feature, i) => (
                <motion.li
                  key={feature}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className="flex items-start gap-3 rounded-xl border border-hairline/60 bg-warmwhite/60 px-4 py-3.5"
                >
                  <span className="mt-0.5 inline-flex h-5 w-5 flex-none items-center justify-center rounded-full bg-terracotta/15 text-terracotta">
                    <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </span>
                  <span className="text-sm text-charcoal/85">{feature}</span>
                </motion.li>
              ))}
            </ul>

            <div className="mt-8 grid grid-cols-3 gap-3 border-t border-hairline pt-6">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  This Month
                </p>
                <p className="display mt-1 text-xl text-charcoal sm:text-2xl">₹4.8L</p>
                <p className="text-xs text-muted">Rent collected</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  On Time
                </p>
                <p className="display mt-1 text-xl text-terracotta sm:text-2xl">98%</p>
                <p className="text-xs text-muted">Across 62 units</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  Pending
                </p>
                <p className="display mt-1 text-xl text-charcoal sm:text-2xl">2</p>
                <p className="text-xs text-muted">Auto-reminders sent</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
