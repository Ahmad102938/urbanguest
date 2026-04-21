"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const headline = ["Smarter", "Living.", "Seamless", "Renting."];

function BuildingOutline() {
  return (
    <svg
      viewBox="0 0 520 600"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
      aria-hidden="true"
    >
      <g
        stroke="#1C1C1E"
        strokeWidth="1.2"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        {/* Main tower */}
        <path d="M110 590 V210 L230 150 L230 590 Z" />
        {/* Secondary block */}
        <path d="M230 590 V90 L360 70 L360 590 Z" />
        {/* Rooftop piece */}
        <path d="M360 590 V260 L460 250 L460 590 Z" />

        {/* Windows — main tower */}
        {Array.from({ length: 10 }).map((_, r) =>
          Array.from({ length: 3 }).map((_, c) => (
            <rect
              key={`a-${r}-${c}`}
              x={130 + c * 28}
              y={240 + r * 32}
              width="18"
              height="22"
            />
          )),
        )}
        {/* Windows — secondary block */}
        {Array.from({ length: 13 }).map((_, r) =>
          Array.from({ length: 3 }).map((_, c) => (
            <rect
              key={`b-${r}-${c}`}
              x={252 + c * 30}
              y={120 + r * 34}
              width="20"
              height="22"
            />
          )),
        )}
        {/* Windows — small */}
        {Array.from({ length: 8 }).map((_, r) =>
          Array.from({ length: 2 }).map((_, c) => (
            <rect
              key={`c-${r}-${c}`}
              x={380 + c * 28}
              y={290 + r * 34}
              width="18"
              height="22"
            />
          )),
        )}

        {/* Door and ground */}
        <path d="M40 590 H490" />
        <rect x="170" y="540" width="40" height="50" />
        <path d="M295 590 V550 H340 V590" />

        {/* Accent antenna */}
        <path d="M295 90 V40" stroke="#C4622D" strokeWidth="1.5" />
        <circle cx="295" cy="36" r="4" fill="#C4622D" stroke="#C4622D" />
      </g>
    </svg>
  );
}

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 dot-bg opacity-60" aria-hidden />
      <div className="warm-noise absolute inset-0" aria-hidden />

      <div className="container-page relative grid gap-12 pb-16 pt-10 sm:pt-14 md:pb-20 md:pt-20 lg:grid-cols-12 lg:gap-6 lg:pb-32 lg:pt-28">
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-hairline bg-white px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-charcoal/70 sm:text-[11px] sm:tracking-[0.18em]"
          >
            <span className="h-1.5 w-1.5 flex-none rounded-full bg-terracotta" />
            <span className="sm:hidden">Pune · PropTech</span>
            <span className="hidden sm:inline">Pune · Real Estate · Rental Tech</span>
          </motion.div>

          <h1 className="display text-[2.5rem] leading-[1] text-charcoal sm:text-5xl md:text-6xl lg:text-[5rem] xl:text-[5.5rem]">
            {headline.map((word, i) => (
              <motion.span
                key={word + i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.08, ease: [0.21, 0.47, 0.32, 0.98] }}
                className="mr-2 inline-block sm:mr-3"
              >
                {word.endsWith(".") ? (
                  <>
                    {word.slice(0, -1)}
                    <span className="text-terracotta">.</span>
                  </>
                ) : (
                  word
                )}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-7 max-w-xl text-base leading-relaxed text-muted md:text-lg"
          >
            UrbanGuest brings together premium lodging, real estate expertise,
            and powerful rental management — all in one place.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <Link href="/rental-management" className="btn-primary">
              Explore Rental Management
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="https://urbanguest.in"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              View Our Properties
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-muted"
          >
            <div className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-charcoal/40" />
              <span className="font-mono uppercase tracking-[0.14em]">Based in Magarpatta City</span>
            </div>
            <div className="hidden items-center gap-2 md:flex">
              <span className="h-1 w-1 rounded-full bg-charcoal/40" />
              <span className="font-mono uppercase tracking-[0.14em]">12+ years serving Pune</span>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative hidden lg:col-span-5 lg:block"
        >
          <div className="absolute inset-0 -right-20 flex items-end justify-end">
            <div className="h-[520px] w-full max-w-[460px]">
              <BuildingOutline />
            </div>
          </div>
          <div className="pointer-events-none absolute bottom-8 right-4 max-w-[220px] rounded-2xl border border-hairline bg-white/90 p-4 shadow-card backdrop-blur">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-terracotta">
              Currently Live
            </p>
            <p className="mt-2 text-sm text-charcoal">
              500+ units managed across Pune, with 98% on-time rent collection.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
