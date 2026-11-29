import React from 'react';
import { Check } from 'lucide-react';
import { SERVICES, COMPANY_INFO } from '../data/services.js';
import { Section } from '../components/Section.jsx';
import { Breadcrumbs } from '../components/Breadcrumbs.jsx';
import { Button } from '../components/Button.jsx';

export function Services() {
  return (
    <>
      <section className="bg-canvas border-b border-line pt-12 pb-14 sm:pt-16 sm:pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[{ label: 'Home', href: '#/' }, { label: 'Services' }]}
          />
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-ink-primary max-w-3xl">
            Services built for measurable business operations
          </h1>
          <p className="mt-5 text-lg text-ink-secondary leading-relaxed max-w-[62ch]">
            Every engagement starts with a clear written scope. Below is what
            we build, what you receive at handover, and an example of how each
            service works in practice.
          </p>
        </div>
      </section>

      <Section bg="surface1" borderBottom>
        <div className="divide-y divide-line">
          {SERVICES.map((service) => (
            <article
              key={service.slug}
              id={service.slug}
              className="py-12 first:pt-0 last:pb-0"
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                {/* Left column: photo, title, description, link */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="overflow-hidden rounded-xl border border-line bg-surface-2 aspect-[16/9]">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      width={640}
                      height={360}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink-primary pt-1">
                    <a
                      href={`#/services/${service.slug}`}
                      className="hover:text-teal-text transition-colors"
                    >
                      {service.title}
                    </a>
                  </h2>
                  <p className="text-base text-ink-secondary leading-relaxed max-w-[54ch]">
                    {service.description}
                  </p>
                  <div className="pt-1">
                    <Button
                      href={`#/services/${service.slug}`}
                      variant="secondary"
                      size="sm"
                    >
                      Open {service.title} details
                    </Button>
                  </div>
                </div>

                {/* Middle column: what the client receives */}
                <div className="lg:col-span-4 bg-canvas border border-line rounded-xl p-6">
                  <h3 className="font-display text-base font-semibold text-ink-primary">
                    What you receive
                  </h3>
                  <ul className="mt-4 space-y-3 text-sm text-ink-secondary">
                    {service.clientReceives.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className="h-4 w-4 text-teal-text shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right column: typical project example */}
                <div className="lg:col-span-3 bg-canvas border border-line rounded-xl p-6 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-semibold text-teal-text">
                      Typical project example
                    </p>
                    <h3 className="mt-1.5 font-display text-lg font-semibold text-ink-primary">
                      {service.typicalProject.title}
                    </h3>
                    <p className="mt-3 text-sm text-ink-secondary leading-relaxed">
                      {service.typicalProject.solution}
                    </p>
                  </div>
                  <p className="mt-5 pt-4 border-t border-line text-xs text-ink-muted">
                    Typical timeline: {service.typicalProject.timeline}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section bg="canvas">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink-primary">
              Not sure which service fits your current stage?
            </h2>
            <p className="mt-2 text-base text-ink-secondary max-w-[56ch]">
              Tell us what your team is trying to solve and we will recommend a
              focused starting scope.
            </p>
          </div>
          <Button
            href={COMPANY_INFO.whatsappHref}
            external
            variant="accent"
            size="lg"
          >
            Message us on WhatsApp
          </Button>
        </div>
      </Section>
    </>
  );
}