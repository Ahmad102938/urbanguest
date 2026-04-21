"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "500+", label: "Properties Managed" },
  { value: "12+", label: "Years in Pune Real Estate" },
  { value: "98%", label: "On-Time Rent Collection" },
  { value: "3000+", label: "Happy Tenants" },
];

export default function StatsBar() {
  return (
    <section className="container-page">
      <div className="relative overflow-hidden rounded-3xl bg-charcoal px-6 py-10 md:px-12 md:py-14">
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.8) 1px, transparent 0)",
            backgroundSize: "20px 20px",
          }}
          aria-hidden
        />
        <div className="relative grid grid-cols-2 gap-10 md:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex flex-col"
            >
              <span className="display text-4xl text-terracotta md:text-5xl">
                {stat.value}
              </span>
              <span className="mt-2 text-sm text-white/70">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
