import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export function ServiceRow({ service, compact = false }) {
  return (
    <article className="group border-b border-line py-7 first:border-t transition-colors">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-center lg:gap-8">
        <div className="lg:col-span-2">
          <a
            href={`#/services/${service.slug}`}
            className="block overflow-hidden rounded-lg border border-line bg-surface-2 aspect-[16/10]"
          >
            <img
              src={service.image}
              alt={service.imageAlt}
              width={320}
              height={200}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </a>
        </div>

        <div className="lg:col-span-3">
          <h3 className="font-display text-xl sm:text-2xl font-semibold text-ink-primary">
            <a
              href={`#/services/${service.slug}`}
              className="inline-flex items-baseline gap-1.5 hover:text-teal-text transition-colors"
            >
              <span>{service.title}</span>
              <ArrowUpRight
                className="h-4 w-4 text-ink-muted group-hover:text-teal-text shrink-0 translate-y-0.5 transition-colors"
                aria-hidden="true"
              />
            </a>
          </h3>
        </div>

        <div className="lg:col-span-4">
          <p className="text-ink-secondary text-sm sm:text-base leading-relaxed max-w-[56ch]">
            {compact ? service.shortSummary : service.description}
          </p>
        </div>

        <div className="lg:col-span-3 lg:text-right">
          <a
            href={`#/services/${service.slug}`}
            className="inline-block text-sm font-medium text-teal-text hover:text-ink-primary underline underline-offset-4 transition-colors"
          >
            View deliverables and example
          </a>
        </div>
      </div>
    </article>
  );
}