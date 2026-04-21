import Link from "next/link";
import { ArrowUpRight, MapPin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-hairline bg-warmwhite">
      <div className="container-page py-16">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link href="/" className="inline-flex items-baseline">
              <span className="font-display text-2xl font-bold tracking-tight text-charcoal">
                UrbanGuest
              </span>
              <span className="ml-0.5 inline-block h-2 w-2 translate-y-[-1px] rounded-full bg-terracotta" />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              Lodging, real estate, and rental management — built for Pune landlords and
              tenants. Based in Magarpatta City.
            </p>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-charcoal/60">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-charcoal/80">
              <li>
                <Link href="/" className="hover:text-terracotta">Home</Link>
              </li>
              <li>
                <Link href="/rental-management" className="hover:text-terracotta">
                  Rental Management
                </Link>
              </li>
              <li>
                <Link href="/lodging" className="hover:text-terracotta">
                  Lodging & Stays
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-terracotta">Contact</Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-charcoal/60">
              Services
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-charcoal/80">
              <li>Rental Management System</li>
              <li>Lodging & Bedding</li>
              <li>Real Estate Advisory</li>
              <li>
                <a
                  href="https://urbanguest.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-terracotta"
                >
                  Listings Portal
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-charcoal/60">
              Contact
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-charcoal/80">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 flex-none text-terracotta" />
                <span>
                  Office No. F-27, Magarpatta City,<br />
                  Pune, Maharashtra 411028
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 flex-none text-terracotta" />
                <a href="mailto:flucks.dev@gmail.com" className="hover:text-terracotta">
                  flucks.dev@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-hairline pt-6 text-xs text-muted md:flex-row md:items-center">
          <p>© 2025 UrbanGuest. All rights reserved.</p>
          <p className="font-mono uppercase tracking-[0.14em]">
            Made with care · Pune, India
          </p>
        </div>
      </div>
    </footer>
  );
}
