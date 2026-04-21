"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Mail, MapPin, Clock } from "lucide-react";

type Interest =
  | "Rental Management"
  | "Lodging"
  | "Real Estate"
  | "General Inquiry";

type FormState = {
  name: string;
  email: string;
  phone: string;
  message: string;
  interest: Interest;
};

const initialForm: FormState = {
  name: "",
  email: "",
  phone: "",
  message: "",
  interest: "Rental Management",
};

export default function ContactClient() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Something went wrong. Please try again.");
      }
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  const update =
    <K extends keyof FormState>(key: K) =>
    (value: FormState[K]) =>
      setForm((prev) => ({ ...prev, [key]: value }));

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 dot-bg opacity-60" aria-hidden />
        <div className="container-page relative pb-10 pt-10 sm:pt-14 md:pb-16 md:pt-24">
          <div className="inline-flex items-center gap-2 rounded-full border border-hairline bg-white px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-charcoal/70">
            <span className="h-1.5 w-1.5 rounded-full bg-terracotta" />
            Get in Touch
          </div>
          <h1 className="display mt-6 max-w-3xl text-[2.5rem] leading-[1.02] text-charcoal sm:text-5xl md:text-6xl">
            Let&apos;s talk about your <span className="text-terracotta">rentals.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
            Whether you&apos;re a landlord looking to automate, a tenant
            searching for a stay, or a developer building in Pune — we&apos;re
            happy to help.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="container-page pb-20 md:pb-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Contact Info */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-hairline bg-surface p-6 shadow-soft sm:p-8">
              <span className="eyebrow">Our Office</span>
              <h2 className="display mt-3 text-3xl text-charcoal">
                Visit us in Magarpatta.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Drop by or send a note. We usually respond within one business
                day.
              </p>

              <ul className="mt-8 space-y-5">
                <li className="flex items-start gap-3">
                  <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-terracotta/10 text-terracotta">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                      Address
                    </p>
                    <p className="mt-1 text-sm text-charcoal">
                      Office No. F-27, Magarpatta City,
                      <br />
                      Pune, Maharashtra 411028
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-terracotta/10 text-terracotta">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                      Email
                    </p>
                    <a
                      href="mailto:flucks.dev@gmail.com"
                      className="mt-1 inline-block text-sm text-charcoal hover:text-terracotta"
                    >
                      flucks.dev@gmail.com
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-terracotta/10 text-terracotta">
                    <Clock className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                      Hours
                    </p>
                    <p className="mt-1 text-sm text-charcoal">
                      Mon – Sat · 10:00 – 19:00 IST
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Map embed */}
            <div className="mt-6 overflow-hidden rounded-2xl border border-hairline bg-surface shadow-soft">
              <iframe
                title="UrbanGuest office at Magarpatta City, Pune"
                src="https://www.google.com/maps?q=Magarpatta+City,+Pune,+Maharashtra&output=embed"
                width="100%"
                height="280"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-hairline bg-surface p-6 shadow-soft sm:p-8 md:p-10">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="flex min-h-[520px] flex-col items-center justify-center text-center"
                >
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-terracotta/10 text-terracotta">
                    <CheckCircle2 className="h-7 w-7" />
                  </span>
                  <h3 className="display mt-6 text-3xl text-charcoal">
                    Message received.
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
                    Thanks, {form.name || "friend"}. We&apos;ll get back to you
                    at <span className="text-charcoal">{form.email}</span>{" "}
                    within one business day.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setForm(initialForm);
                      setSubmitted(false);
                    }}
                    className="mt-8 btn-secondary"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <span className="eyebrow">Contact Form</span>
                    <h2 className="display mt-3 text-3xl text-charcoal">
                      Tell us what you need.
                    </h2>
                  </div>

                  <div className="grid gap-5 md:grid-cols-2">
                    <Field label="Your Name" required>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => update("name")(e.target.value)}
                        placeholder="Full name"
                        className="input-field"
                      />
                    </Field>
                    <Field label="Email" required>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => update("email")(e.target.value)}
                        placeholder="you@example.com"
                        className="input-field"
                      />
                    </Field>
                  </div>

                  <div className="grid gap-5 md:grid-cols-2">
                    <Field label="Phone" hint="Optional">
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => update("phone")(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="input-field"
                      />
                    </Field>
                    <Field label="I'm interested in" required>
                      <select
                        required
                        value={form.interest}
                        onChange={(e) =>
                          update("interest")(e.target.value as Interest)
                        }
                        className="input appearance-none pr-10"
                      >
                        <option>Rental Management</option>
                        <option>Lodging</option>
                        <option>Real Estate</option>
                        <option>General Inquiry</option>
                      </select>
                    </Field>
                  </div>

                  <Field label="Message" required>
                    <textarea
                      required
                      value={form.message}
                      onChange={(e) => update("message")(e.target.value)}
                      placeholder="Tell us about your portfolio, timeline, or what you're looking for."
                      rows={5}
                      className="input resize-none"
                    />
                  </Field>

                  {error && (
                    <div className="rounded-xl border border-terracotta/30 bg-terracotta/5 px-4 py-3 text-sm text-terracotta-dark">
                      {error}
                    </div>
                  )}

                  <div className="flex flex-col-reverse items-stretch justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                    <p className="text-xs text-muted">
                      We&apos;ll never share your details. Promise.
                    </p>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn-primary disabled:opacity-60"
                    >
                      {submitting ? "Sending…" : "Send Message"}
                      {!submitting && <ArrowRight className="h-4 w-4" />}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

    </>
  );
}

function Field({
  label,
  required,
  hint,
  children,
}: {
  label: string;
  required?: boolean;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <div className="mb-2 flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-charcoal/70">
          {label}
          {required && <span className="ml-1 text-terracotta">*</span>}
        </span>
        {hint && (
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            {hint}
          </span>
        )}
      </div>
      {children}
    </label>
  );
}
