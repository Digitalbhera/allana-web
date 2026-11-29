import React from 'react';
import { MapPin, Phone, MessageSquare } from 'lucide-react';
import { SERVICES, COMPANY_INFO } from '../data/services.js';

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-surface-1 border-t border-line text-ink-secondary">
      {/* Subtle geometric lattice accent in low opacity */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-full w-80 opacity-[0.06] text-teal-text"
        viewBox="0 0 240 240"
        fill="none"
      >
        <defs>
          <pattern
            id="footer-node-lattice"
            width="60"
            height="60"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M30 8L12 50M30 8L48 50M18 36H42"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <circle cx="30" cy="8" r="2.2" fill="currentColor" />
            <circle cx="12" cy="50" r="1.8" fill="currentColor" />
            <circle cx="48" cy="50" r="1.8" fill="currentColor" />
          </pattern>
        </defs>
        <rect width="240" height="240" fill="url(#footer-node-lattice)" />
      </svg>

      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <a
              href="#/"
              className="inline-flex items-center gap-3 font-display text-2xl font-bold text-ink-primary"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-canvas border border-line">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 36 36"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M18 6.5L8.5 28.5M18 6.5L27.5 28.5M12 21.5H24"
                    className="stroke-teal-text"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="18" cy="6.5" r="2.8" className="fill-saffron" />
                  <circle cx="8.5" cy="28.5" r="2.3" className="fill-ink-primary" />
                  <circle cx="27.5" cy="28.5" r="2.3" className="fill-ink-primary" />
                </svg>
              </span>
              <span>{COMPANY_INFO.name}</span>
            </a>

            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed max-w-[44ch]">
              Software engineering, web development, AI workflows, data
              analysis, and social media marketing for businesses in Dubai and
              across the Gulf.
            </p>

            <div className="space-y-2.5 pt-2 text-sm">
              <p className="flex items-start gap-2.5">
                <MapPin
                  className="h-4 w-4 text-teal-text shrink-0 mt-1"
                  aria-hidden="true"
                />
                <span>{COMPANY_INFO.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone
                  className="h-4 w-4 text-teal-text shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="hover:text-ink-primary transition-colors"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <MessageSquare
                  className="h-4 w-4 text-teal-text shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={COMPANY_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-teal-text hover:text-ink-primary underline decoration-saffron decoration-2 underline-offset-4 transition-colors"
                >
                  WhatsApp {COMPANY_INFO.phoneDisplay}
                </a>
              </p>
            </div>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-display text-sm font-semibold text-ink-primary">
              Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <a
                    href={`#/services/${service.slug}`}
                    className="hover:text-teal-text transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-display text-sm font-semibold text-ink-primary">
              Company
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#/" className="hover:text-teal-text transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#/about"
                  className="hover:text-teal-text transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#/team"
                  className="hover:text-teal-text transition-colors"
                >
                  Leadership &amp; Team
                </a>
              </li>
              <li>
                <a
                  href="#/contact"
                  className="hover:text-teal-text transition-colors"
                >
                  Contact &amp; Location
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-line pt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-ink-muted">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.name} (
            {COMPANY_INFO.domain}). All rights reserved.
          </p>
          <p>Mai Tower, Al Nada 1, Dubai, United Arab Emirates</p>
        </div>
      </div>
    </footer>
  );
}