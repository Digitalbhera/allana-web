import React from 'react';
import { Check } from 'lucide-react';
import { getServiceBySlug, SERVICES, COMPANY_INFO } from '../data/services.js';
import { Section } from '../components/Section.jsx';
import { Breadcrumbs } from '../components/Breadcrumbs.jsx';
import { Button } from '../components/Button.jsx';
import { NotFound } from './NotFound.jsx';

export function ServiceDetail({ slug }) {
  const service = getServiceBySlug(slug);

  if (!service) {
    return <NotFound />;
  }

  const relatedServices = SERVICES.filter((s) =>
    service.relatedSlugs.includes(s.slug)
  );

  const whatsappPrefill = `https://wa.me/${
    COMPANY_INFO.whatsappNumber
  }?text=${encodeURIComponent(
    `Hello Allana Web, I would like to discuss a ${service.title} project.`
  )}`;

  return (
    <>
      <section className="bg-canvas border-b border-line pt-12 pb-14 sm:pt-16 sm:pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '#/' },
              { label: 'Services', href: '#/services' },
              { label: service.title },
            ]}
          />

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h1 className="font-display text-4xl sm:text-5xl font-bold text-ink-primary">
                {service.title}
              </h1>

              <p className="mt-5 text-lg text-ink-secondary leading-relaxed max-w-[60ch]">
                {service.description}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button
                  href={whatsappPrefill}
                  external
                  variant="accent"
                  size="lg"
                >
                  Discuss {service.title} on WhatsApp
                </Button>
                <Button href="#/contact" variant="secondary" size="lg">
                  Send details via form
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-line bg-surface-1 aspect-[16/10]">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  width={800}
                  height={500}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section bg="surface1" borderBottom>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Deliverables */}
          <div className="lg:col-span-6">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink-primary">
              What you receive
            </h2>
            <p className="mt-3 text-base text-ink-secondary max-w-[54ch]">
              Concrete deliverables included in our {service.title.toLowerCase()}{' '}
              engagements:
            </p>
            <ul className="mt-6 space-y-3.5">
              {service.clientReceives.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 bg-canvas border border-line rounded-lg p-4 text-sm sm:text-base text-ink-primary"
                >
                  <Check
                    className="h-5 w-5 text-teal-text shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Typical Project Walkthrough */}
          <div className="lg:col-span-6">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink-primary">
              Typical project example
            </h2>
            <div className="mt-6 bg-canvas border border-line rounded-xl p-6 sm:p-8 space-y-5">
              <div>
                <p className="text-xs font-semibold text-teal-text">Scenario</p>
                <h3 className="mt-1 font-display text-xl font-semibold text-ink-primary">
                  {service.typicalProject.title}
                </h3>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-ink-primary">
                  Operational bottleneck
                </h4>
                <p className="mt-1.5 text-sm sm:text-base text-ink-secondary leading-relaxed">
                  {service.typicalProject.problem}
                </p>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-ink-primary">
                  What we built
                </h4>
                <p className="mt-1.5 text-sm sm:text-base text-ink-secondary leading-relaxed">
                  {service.typicalProject.solution}
                </p>
              </div>

              <div className="pt-4 border-t border-line flex items-center justify-between text-sm">
                <span className="text-ink-muted">Typical delivery window</span>
                <span className="font-semibold text-ink-primary">
                  {service.typicalProject.timeline}
                </span>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Related Services */}
      {relatedServices.length > 0 && (
        <Section bg="canvas">
          <h2 className="font-display text-2xl font-bold text-ink-primary">
            Often combined with
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {relatedServices.map((related) => (
              <div
                key={related.slug}
                className="bg-surface-1 border border-line rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-display text-xl font-semibold text-ink-primary">
                    {related.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-ink-secondary leading-relaxed">
                    {related.shortSummary}
                  </p>
                </div>
                <div className="mt-5">
                  <a
                    href={`#/services/${related.slug}`}
                    className="text-sm font-semibold text-teal-text hover:text-ink-primary underline decoration-saffron decoration-2 underline-offset-4"
                  >
                    Read about {related.title}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </Section>
      )}
    </>
  );
}