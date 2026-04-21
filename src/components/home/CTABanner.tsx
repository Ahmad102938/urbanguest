"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function CTABanner() {
  return (
    <section className="container-page pb-16 md:pb-24 lg:pb-28">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-3xl bg-terracotta px-6 py-12 sm:px-8 sm:py-16 md:px-16 md:py-20"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.9) 1px, transparent 0)",
            backgroundSize: "22px 22px",
          }}
          aria-hidden
        />
        <div className="pointer-events-none absolute -right-24 -top-20 h-80 w-80 rounded-full bg-white/10 blur-3xl" aria-hidden />

        <div className="relative grid items-center gap-8 md:grid-cols-12">
          <div className="md:col-span-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/80">
              Get in Touch
            </p>
            <h2 className="display mt-3 text-3xl leading-tight text-white md:text-5xl">
              Ready to simplify your rental management?
            </h2>
            <p className="mt-4 max-w-lg text-base text-white/85">
              Let&apos;s talk about your portfolio — we&apos;ll show you exactly
              how UrbanGuest can work for you. No obligations.
            </p>
          </div>
          <div className="md:col-span-4 md:justify-self-end">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 font-medium text-terracotta shadow-card transition-transform hover:-translate-y-0.5"
            >
              Contact Us Today
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
