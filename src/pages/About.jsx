import React from 'react';
import { COMPANY_INFO, SITE_IMAGES } from '../data/services.js';
import { Section } from '../components/Section.jsx';
import { Breadcrumbs } from '../components/Breadcrumbs.jsx';
import { Button } from '../components/Button.jsx';

const WORK_STEPS = [
  {
    step: '1. Discovery and written scope',
    detail:
      'We review your current tools, talk with the staff who use them daily, and write down exact deliverables, costs, and timelines before asking for a commitment.',
  },
  {
    step: '2. Weekly working builds',
    detail:
      'Instead of disappearing for months, we share working screens, data models, or campaign drafts every week so you can test and give feedback early.',
  },
  {
    step: '3. Launch and staff handover',
    detail:
      'We deploy to your production environment, transfer full repository and account ownership to your company, and train your team on daily operation.',
  },
  {
    step: '4. Measured post-launch support',
    detail:
      'After launch, we stay available for maintenance, reporting reviews, and incremental improvements as your volume grows.',
  },
];

export function About() {
  return (
    <>
      <section className="bg-canvas border-b border-line pt-12 pb-14 sm:pt-16 sm:pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[{ label: 'Home', href: '#/' }, { label: 'About' }]}
          />
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h1 className="font-display text-4xl sm:text-5xl font-bold text-ink-primary">
                A Dubai technology studio built around direct accountability
              </h1>
              <p className="mt-5 text-lg text-ink-secondary leading-relaxed max-w-[60ch]">
                Founded by {COMPANY_INFO.ceo} and based in Al Nada 1, Dubai,
                Allana Web helps business owners across the UAE and Gulf build
                reliable software, web platforms, AI workflows, data reporting,
                and social media channels.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-line bg-surface-1 aspect-[16/10]">
                <img
                  src={SITE_IMAGES.officeWorkspace.src}
                  alt={SITE_IMAGES.officeWorkspace.alt}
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
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-display text-3xl font-bold text-ink-primary">
              Why we started Allana Web
            </h2>
            <p className="text-base text-ink-secondary leading-relaxed max-w-[58ch]">
              Across Dubai and the wider Gulf, many small and mid-sized
              companies face an awkward choice when buying technology. Large
              consultancies charge enterprise fees and assign junior staff after
              the sales pitch. Freelance marketplaces are inexpensive at first
              but often stall halfway through delivery.
            </p>
            <p className="text-base text-ink-secondary leading-relaxed max-w-[58ch]">
              Allana Web sits in the middle: a compact, senior team working out
              of Mai Tower in Dubai where the people who scope your project are
              the same engineers, AI specialists, analysts, and marketers who
              build it.
            </p>
          </div>

          <div className="lg:col-span-6 bg-canvas border border-line rounded-xl p-6 sm:p-8 space-y-5">
            <h2 className="font-display text-2xl font-bold text-ink-primary">
              Our studio standards
            </h2>
            <ul className="space-y-4 text-sm sm:text-base text-ink-secondary">
              <li className="border-b border-line pb-4">
                <strong className="text-ink-primary font-semibold block">
                  Plain language over jargon
                </strong>
                We explain technical trade-offs in clear commercial terms so you
                can make confident budget decisions.
              </li>
              <li className="border-b border-line pb-4">
                <strong className="text-ink-primary font-semibold block">
                  Full client ownership
                </strong>
                Your code, servers, domains, and ad accounts remain your legal
                property at every stage.
              </li>
              <li>
                <strong className="text-ink-primary font-semibold block">
                  Honest feasibility checks
                </strong>
                If an off-the-shelf tool solves your problem cheaper than custom
                development, we tell you before writing a line of code.
              </li>
            </ul>
          </div>
        </div>
      </Section>

      <Section bg="canvas" borderBottom>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink-primary">
              How our team works
            </h2>
            <p className="mt-3 text-base text-ink-secondary max-w-[58ch]">
              A four-stage delivery rhythm that keeps projects visible from
              first call to handover.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-line bg-surface-1 aspect-[16/9]">
              <img
                src={SITE_IMAGES.teamSession.src}
                alt={SITE_IMAGES.teamSession.alt}
                width={800}
                height={450}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {WORK_STEPS.map((item) => (
            <div
              key={item.step}
              className="bg-surface-1 border border-line rounded-xl p-6 sm:p-7"
            >
              <h3 className="font-display text-xl font-semibold text-teal-text">
                {item.step}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-ink-secondary leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        {/* OWNER PLACEHOLDER: Add company registration details, client milestones, or real studio photos here. */}
      </Section>

      <Section bg="surface1">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink-primary">
              Meet the people behind the work
            </h2>
            <p className="mt-2 text-base text-ink-secondary">
              View profiles for {COMPANY_INFO.ceo}, our AI/ML engineering team,
              and department leads.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href="#/team" variant="secondary" size="md">
              View team profiles
            </Button>
            <Button
              href={COMPANY_INFO.whatsappHref}
              external
              variant="accent"
              size="md"
            >
              Message us on WhatsApp
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}