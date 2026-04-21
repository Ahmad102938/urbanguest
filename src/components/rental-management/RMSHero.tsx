"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function RMSHero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 dot-bg opacity-60" aria-hidden />
      <div className="container-page relative pb-16 pt-10 sm:pt-14 md:pb-28 md:pt-24">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 rounded-full border border-hairline bg-white px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-charcoal/70 sm:text-[11px] sm:tracking-[0.18em]"
        >
          <span className="h-1.5 w-1.5 flex-none rounded-full bg-terracotta" />
          <span className="sm:hidden">UrbanGuest RMS</span>
          <span className="hidden sm:inline">UrbanGuest RMS · SaaS Platform</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="display mt-6 max-w-4xl text-[2.5rem] leading-[1.02] text-charcoal sm:text-5xl md:text-6xl lg:text-7xl"
        >
          Rental Management, <span className="text-terracotta">Reimagined.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-6 max-w-2xl text-base leading-relaxed text-muted md:text-lg"
        >
          Purpose-built for Indian landlords and property managers. Automate
          rent, enforce policies, and grow your portfolio — without the
          headaches.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          <Link href="/contact" className="btn-primary">
            Request a Demo
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a href="#features" className="btn-secondary">
            See Features
          </a>
        </motion.div>
      </div>
    </section>
  );
}
