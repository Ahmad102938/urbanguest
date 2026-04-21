"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";

const locations = ["Magarpatta", "Hadapsar", "Kharadi", "Viman Nagar"];

export default function LodgingTeaser() {
  return (
    <section className="relative overflow-hidden bg-warmwhite">
      <div className="absolute inset-0 warm-noise opacity-80" aria-hidden />
      <div className="container-page relative py-16 md:py-24 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <span className="eyebrow">Lodging & Bedding</span>
            <h2 className="display mt-4 text-4xl leading-[1.05] text-charcoal md:text-5xl">
              Find your perfect stay in Pune.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted md:text-lg">
              Furnished flats, PG-style lodges, and short-term rentals across
              the Magarpatta and Hadapsar belt — vetted, maintained, and ready
              to move into.
            </p>

            <div className="mt-8 flex flex-wrap gap-2">
              {locations.map((loc) => (
                <span
                  key={loc}
                  className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-white px-3 py-1.5 text-xs text-charcoal/80"
                >
                  <MapPin className="h-3 w-3 text-terracotta" />
                  {loc}
                </span>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="https://urbanguest.in"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Browse All Properties
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <span className="text-xs font-mono uppercase tracking-[0.18em] text-muted">
                Powered by UrbanGuest Listings
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-3xl border border-hairline bg-surface p-6 shadow-card">
              <div className="rounded-2xl bg-charcoal p-8 text-white">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-terracotta">
                  Featured Stay
                </p>
                <h3 className="display mt-3 text-2xl">2 BHK Furnished · Magarpatta</h3>
                <p className="mt-2 text-sm text-white/60">
                  Walkable to Cybercity · Housekeeping included
                </p>

                <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/10 pt-5">
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-white/50">Type</p>
                    <p className="mt-1 text-sm">Flat</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-white/50">Term</p>
                    <p className="mt-1 text-sm">Short + Long</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-white/50">Furnishing</p>
                    <p className="mt-1 text-sm">Fully furnished</p>
                  </div>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between px-2 text-xs text-muted">
                <span>+ 500 more properties listed</span>
                <span className="font-mono uppercase tracking-[0.14em]">urbanguest.in</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
