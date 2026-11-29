import React, { useState } from 'react';
import { MapPin, Phone } from 'lucide-react';
import { SERVICES, COMPANY_INFO, SITE_IMAGES } from '../data/services.js';
import { CEO_PROFILE } from '../data/team.js';
import { Section } from '../components/Section.jsx';
import { Button } from '../components/Button.jsx';
import { ServiceRow } from '../components/ServiceRow.jsx';
import { AIDataFlow } from '../components/AIDataFlow.jsx';

export function Home() {
  const [ceoImgError, setCeoImgError] = useState(false);

  return (
    <>
      {/* Home Hero — crisp white theme with animated AI & moving data system */}
      <section className="bg-canvas border-b border-line py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 motion-safe:animate-hero-enter">
              <p className="inline-flex items-center gap-2 rounded-full bg-teal-subtle border border-teal-border px-3.5 py-1 text-xs sm:text-sm font-medium text-teal-text">
                <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Al Nada 1, Dubai — Serving businesses across the Gulf</span>
              </p>

              <h1 className="mt-5 font-display text-4xl sm:text-5xl font-bold text-ink-primary leading-[1.1]">
                AI systems, custom software, and digital growth for Gulf
                businesses.
              </h1>

              <p className="mt-5 text-base sm:text-lg text-ink-secondary leading-relaxed max-w-[54ch]">
                Allana Web connects your operational data, web platforms, and
                customer channels into practical software, applied AI tools,
                executive dashboards, and managed social campaigns.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button
                  href={COMPANY_INFO.whatsappHref}
                  external
                  variant="accent"
                  size="lg"
                >
                  Message us on WhatsApp
                </Button>
                <Button href="#/services" variant="secondary" size="lg">
                  Explore our five services
                </Button>
              </div>

              <div className="mt-8 pt-6 border-t border-line flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-muted">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-center gap-2 font-medium text-ink-primary hover:text-teal-text transition-colors"
                >
                  <Phone className="h-4 w-4 text-teal-text" aria-hidden="true" />
                  <span>Call {COMPANY_INFO.phoneDisplay}</span>
                </a>
                <span>Office 18, 4th Floor, Mai Tower, Dubai</span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <AIDataFlow />
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview — clean row layout with photography */}
      <Section bg="surface1" borderBottom ariaLabelledby="home-services-heading">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10">
          <div>
            <h2
              id="home-services-heading"
              className="font-display text-3xl sm:text-4xl font-bold text-ink-primary"
            >
              What we build and manage
            </h2>
            <p className="mt-3 text-base text-ink-secondary max-w-[60ch]">
              Five focused disciplines delivered by an integrated engineering,
              AI, data, and marketing team in Dubai.
            </p>
          </div>
          <a
            href="#/services"
            className="text-sm font-semibold text-teal-text hover:text-ink-primary underline decoration-saffron decoration-2 underline-offset-4"
          >
            Compare all services and deliverables
          </a>
        </div>

        <div>
          {SERVICES.map((service) => (
            <ServiceRow key={service.slug} service={service} compact />
          ))}
        </div>
      </Section>

      {/* Why Work With Us — visual studio image + four focused pillars */}
      <Section bg="canvas" borderBottom ariaLabelledby="why-us-heading">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h2
                id="why-us-heading"
                className="font-display text-3xl sm:text-4xl font-bold text-ink-primary"
              >
                Why business owners work with us
              </h2>
              <p className="mt-4 text-base text-ink-secondary leading-relaxed max-w-[46ch]">
                Technology projects stall when communication passes through
                layers of account managers who never write code or inspect data.
                We keep scoping, building, and reporting direct.
              </p>
            </div>

            <div className="overflow-hidden rounded-xl border border-line bg-surface-1 aspect-[16/10]">
              <img
                src={SITE_IMAGES.dubaiSkyline.src}
                alt={SITE_IMAGES.dubaiSkyline.alt}
                width={800}
                height={500}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 gap-7 sm:grid-cols-2">
            <div className="border-l-2 border-teal pl-5">
              <h3 className="font-display text-lg font-semibold text-ink-primary">
                Direct access in Dubai
              </h3>
              <p className="mt-2 text-sm sm:text-base text-ink-secondary leading-relaxed">
                Meet us at Mai Tower in Al Nada 1 or speak directly with our
                leadership and technical leads on WhatsApp and phone.
              </p>
            </div>

            <div className="border-l-2 border-teal pl-5">
              <h3 className="font-display text-lg font-semibold text-ink-primary">
                You own your code and accounts
              </h3>
              <p className="mt-2 text-sm sm:text-base text-ink-secondary leading-relaxed">
                Every repository, domain, cloud server, and ad account is
                registered under your company name from day one.
              </p>
            </div>

            <div className="border-l-2 border-teal pl-5">
              <h3 className="font-display text-lg font-semibold text-ink-primary">
                Built for Gulf operations
              </h3>
              <p className="mt-2 text-sm sm:text-base text-ink-secondary leading-relaxed">
                We account for bilingual English and Arabic audiences, UAE VAT
                workflows, and WhatsApp-first customer communication.
              </p>
            </div>

            <div className="border-l-2 border-teal pl-5">
              <h3 className="font-display text-lg font-semibold text-ink-primary">
                Clear scope before billing
              </h3>
              <p className="mt-2 text-sm sm:text-base text-ink-secondary leading-relaxed">
                You receive a written list of deliverables, milestones, and
                timelines before work begins—no vague retainers.
              </p>
            </div>
          </div>
        </div>

        {/* OWNER PLACEHOLDER: Add verified client logos, case metrics, or testimonials here once approved for publication. */}
      </Section>

      {/* CEO Message */}
      <Section bg="surface1" borderBottom ariaLabelledby="ceo-message-heading">
        <div className="bg-canvas border border-line rounded-2xl p-7 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-3">
              <div className="overflow-hidden rounded-xl border border-line bg-surface-2 aspect-[4/5] max-w-[240px]">
                {!ceoImgError ? (
                  <img
                    src={CEO_PROFILE.image}
                    alt={`${CEO_PROFILE.name}, ${CEO_PROFILE.title} at Allana Web`}
                    width={320}
                    height={400}
                    loading="lazy"
                    onError={() => setCeoImgError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div
                    role="img"
                    aria-label={`${CEO_PROFILE.name} portrait placeholder`}
                    className="flex h-full w-full flex-col items-center justify-center p-4 text-center"
                  >
                    <span className="font-display text-3xl font-bold text-teal-text">
                      {CEO_PROFILE.initials}
                    </span>
                    <span className="mt-1 text-xs text-ink-muted">
                      CEO Portrait
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-9">
              <h2
                id="ceo-message-heading"
                className="font-display text-2xl sm:text-3xl font-bold text-ink-primary"
              >
                A note from our Chief Executive Officer
              </h2>
              <blockquote className="mt-5 text-base sm:text-lg text-ink-secondary leading-relaxed max-w-[62ch]">
                “Most business owners in Dubai do not need complicated buzzwords.
                They need software that matches their workflow, AI tools
                grounded in their actual records, a website that loads fast, and
                clear numbers they can trust every week. That is the standard we
                hold every project to at Allana Web.”
              </blockquote>
              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-display text-lg font-semibold text-ink-primary">
                    {CEO_PROFILE.name}
                  </p>
                  <p className="text-sm font-medium text-teal-text">
                    {CEO_PROFILE.title}, {COMPANY_INFO.name}
                  </p>
                </div>

                <Button href="#/team" variant="secondary" size="md">
                  Meet Zaheer and the team
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Contact Call to Action */}
      <Section bg="canvas" ariaLabelledby="home-cta-heading">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2
              id="home-cta-heading"
              className="font-display text-3xl sm:text-4xl font-bold text-ink-primary"
            >
              Have a project in mind?
            </h2>
            <p className="mt-3 text-base sm:text-lg text-ink-secondary max-w-[58ch]">
              Send us a quick summary of what you need. We reply during Dubai
              business hours with practical next steps.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row shrink-0">
            <Button
              href={COMPANY_INFO.whatsappHref}
              external
              variant="accent"
              size="lg"
            >
              Message us on WhatsApp
            </Button>
            <Button href="#/contact" variant="secondary" size="lg">
              Use the project form
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}