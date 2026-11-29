import React from 'react';
import { MapPin, Phone, MessageSquare, ExternalLink } from 'lucide-react';
import { COMPANY_INFO } from '../data/services.js';
import { Section } from '../components/Section.jsx';
import { Breadcrumbs } from '../components/Breadcrumbs.jsx';
import { Button } from '../components/Button.jsx';
import { ContactForm } from '../components/ContactForm.jsx';

export function Contact() {
  return (
    <>
      <section className="bg-canvas border-b border-line pt-12 pb-14 sm:pt-16 sm:pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[{ label: 'Home', href: '#/' }, { label: 'Contact' }]}
          />
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-ink-primary max-w-3xl">
            Contact our Dubai office
          </h1>
          <p className="mt-5 text-lg text-ink-secondary leading-relaxed max-w-[60ch]">
            Reach us directly on WhatsApp, call our Dubai line, or visit our
            office in Al Nada 1 to discuss your project.
          </p>
        </div>
      </section>

      <Section bg="canvas">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Contact Details Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-surface-1 border border-line rounded-xl p-6 sm:p-7 space-y-6">
              <div>
                <h2 className="font-display text-xl font-bold text-ink-primary">
                  Direct contact
                </h2>
                <p className="mt-1.5 text-sm text-ink-secondary">
                  Fastest response during UAE business hours (Monday to
                  Saturday).
                </p>
              </div>

              <div className="space-y-4 text-sm sm:text-base">
                <div className="flex items-start gap-3">
                  <MessageSquare
                    className="h-5 w-5 text-teal-text shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-ink-primary">WhatsApp</p>
                    <a
                      href={COMPANY_INFO.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-teal-text hover:text-ink-primary underline decoration-saffron decoration-2 underline-offset-4"
                    >
                      {COMPANY_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    className="h-5 w-5 text-teal-text shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-ink-primary">Phone</p>
                    <a
                      href={COMPANY_INFO.phoneHref}
                      className="text-ink-secondary hover:text-ink-primary"
                    >
                      {COMPANY_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin
                    className="h-5 w-5 text-teal-text shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-ink-primary">
                      Office address
                    </p>
                    <p className="text-ink-secondary mt-0.5">
                      {COMPANY_INFO.address}
                    </p>
                    <a
                      href={COMPANY_INFO.mapHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-text hover:text-ink-primary underline underline-offset-4"
                    >
                      <span>Open Mai Tower, Al Nada, Dubai in Google Maps</span>
                      <ExternalLink
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <Button
                  href={COMPANY_INFO.whatsappHref}
                  external
                  variant="accent"
                  size="md"
                  className="w-full"
                >
                  Message us on WhatsApp now
                </Button>
              </div>
            </div>
          </div>

          {/* Validated Form Column */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </Section>
    </>
  );
}