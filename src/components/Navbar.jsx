import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { SERVICES, COMPANY_INFO } from '../data/services.js';
import { Button } from './Button.jsx';

export function Navbar({ currentPath }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const dropdownRef = useRef(null);
  const dropdownButtonRef = useRef(null);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  }, [currentPath]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setServicesOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        if (servicesOpen) {
          setServicesOpen(false);
          dropdownButtonRef.current?.focus();
        }
        if (mobileOpen) {
          setMobileOpen(false);
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [servicesOpen, mobileOpen]);

  const isServicesActive =
    currentPath === '/services' || currentPath.startsWith('/services/');

  const linkClass = (active) =>
    `text-sm font-medium transition-colors py-1 ${
      active
        ? 'text-teal-text underline decoration-saffron decoration-2 underline-offset-8'
        : 'text-ink-secondary hover:text-ink-primary'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-canvas border-b border-line">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-saffron focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-saffron-ink"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        {/* Distinct Allana Web geometric "A" node brand mark */}
        <a
          href="#/"
          className="flex items-center gap-3 text-ink-primary hover:opacity-90 transition-opacity"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface-1 border border-line">
            <svg
              width="24"
              height="24"
              viewBox="0 0 36 36"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M18 6.5L8.5 28.5M18 6.5L27.5 28.5M12 21.5H24"
                className="stroke-teal-text"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="18" cy="6.5" r="2.8" className="fill-saffron" />
              <circle cx="8.5" cy="28.5" r="2.3" className="fill-ink-primary" />
              <circle cx="27.5" cy="28.5" r="2.3" className="fill-ink-primary" />
              <circle cx="18" cy="21.5" r="2.2" className="fill-teal" />
            </svg>
          </span>
          <span className="font-display text-xl font-bold tracking-tight text-ink-primary">
            {COMPANY_INFO.name}
          </span>
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary"
          className="hidden md:flex md:items-center md:gap-7"
        >
          <a
            href="#/"
            aria-current={currentPath === '/' ? 'page' : undefined}
            className={linkClass(currentPath === '/')}
          >
            Home
          </a>

          <div ref={dropdownRef} className="relative">
            <button
              ref={dropdownButtonRef}
              type="button"
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              onClick={() => setServicesOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1 ${linkClass(
                isServicesActive
              )}`}
            >
              <span>Services</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-150 ${
                  servicesOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {servicesOpen && (
              <div
                role="menu"
                className="absolute left-0 mt-3 w-72 rounded-xl bg-canvas border border-line-strong py-2"
              >
                <a
                  href="#/services"
                  role="menuitem"
                  className="block px-4 py-2.5 text-sm font-semibold text-ink-primary hover:bg-surface-1 border-b border-line"
                >
                  All Services Overview
                </a>
                {SERVICES.map((service) => {
                  const itemActive =
                    currentPath === `/services/${service.slug}`;
                  return (
                    <a
                      key={service.slug}
                      href={`#/services/${service.slug}`}
                      role="menuitem"
                      aria-current={itemActive ? 'page' : undefined}
                      className={`block px-4 py-2.5 text-sm transition-colors ${
                        itemActive
                          ? 'bg-teal-subtle text-teal-text font-semibold'
                          : 'text-ink-secondary hover:bg-surface-1 hover:text-ink-primary'
                      }`}
                    >
                      {service.title}
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          <a
            href="#/about"
            aria-current={currentPath === '/about' ? 'page' : undefined}
            className={linkClass(currentPath === '/about')}
          >
            About
          </a>

          <a
            href="#/team"
            aria-current={currentPath === '/team' ? 'page' : undefined}
            className={linkClass(currentPath === '/team')}
          >
            Team
          </a>

          <a
            href="#/contact"
            aria-current={currentPath === '/contact' ? 'page' : undefined}
            className={linkClass(currentPath === '/contact')}
          >
            Contact
          </a>
        </nav>

        <div className="hidden md:block">
          <Button
            href={COMPANY_INFO.whatsappHref}
            external
            variant="accent"
            size="sm"
          >
            Message us on WhatsApp
          </Button>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden rounded-lg p-2 text-ink-primary hover:bg-surface-1 border border-line"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className="md:hidden bg-surface-1 border-t border-line px-4 pt-3 pb-6 space-y-2"
        >
          <a
            href="#/"
            aria-current={currentPath === '/' ? 'page' : undefined}
            className={`block rounded-lg px-3 py-2.5 text-base font-medium ${
              currentPath === '/'
                ? 'bg-teal-subtle text-teal-text'
                : 'text-ink-primary hover:bg-surface-2'
            }`}
          >
            Home
          </a>

          <div>
            <button
              type="button"
              aria-expanded={mobileServicesOpen}
              onClick={() => setMobileServicesOpen((prev) => !prev)}
              className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-base font-medium ${
                isServicesActive
                  ? 'bg-teal-subtle text-teal-text'
                  : 'text-ink-primary hover:bg-surface-2'
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  mobileServicesOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {mobileServicesOpen && (
              <div className="mt-1 ml-3 border-l border-line-strong pl-3 space-y-1">
                <a
                  href="#/services"
                  className="block rounded-md px-3 py-2 text-sm font-medium text-ink-secondary hover:text-ink-primary"
                >
                  All Services
                </a>
                {SERVICES.map((service) => (
                  <a
                    key={service.slug}
                    href={`#/services/${service.slug}`}
                    className={`block rounded-md px-3 py-2 text-sm ${
                      currentPath === `/services/${service.slug}`
                        ? 'text-teal-text font-semibold'
                        : 'text-ink-secondary hover:text-ink-primary'
                    }`}
                  >
                    {service.title}
                  </a>
                ))}
              </div>
            )}
          </div>

          <a
            href="#/about"
            aria-current={currentPath === '/about' ? 'page' : undefined}
            className={`block rounded-lg px-3 py-2.5 text-base font-medium ${
              currentPath === '/about'
                ? 'bg-teal-subtle text-teal-text'
                : 'text-ink-primary hover:bg-surface-2'
            }`}
          >
            About
          </a>

          <a
            href="#/team"
            aria-current={currentPath === '/team' ? 'page' : undefined}
            className={`block rounded-lg px-3 py-2.5 text-base font-medium ${
              currentPath === '/team'
                ? 'bg-teal-subtle text-teal-text'
                : 'text-ink-primary hover:bg-surface-2'
            }`}
          >
            Team
          </a>

          <a
            href="#/contact"
            aria-current={currentPath === '/contact' ? 'page' : undefined}
            className={`block rounded-lg px-3 py-2.5 text-base font-medium ${
              currentPath === '/contact'
                ? 'bg-teal-subtle text-teal-text'
                : 'text-ink-primary hover:bg-surface-2'
            }`}
          >
            Contact
          </a>

          <div className="pt-3">
            <Button
              href={COMPANY_INFO.whatsappHref}
              external
              variant="accent"
              size="md"
              className="w-full"
            >
              Message us on WhatsApp
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}