import React from 'react';
import { Section } from '../components/Section.jsx';
import { Button } from '../components/Button.jsx';

export function NotFound() {
  return (
    <Section bg="canvas" className="py-24 sm:py-32">
      <div className="max-w-xl">
        <p className="text-sm font-semibold text-teal-text">Page not found</p>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl font-bold text-ink-primary">
          That page does not exist on Allana Web.
        </h1>
        <p className="mt-4 text-base sm:text-lg text-ink-secondary leading-relaxed">
          The link may have changed or been typed incorrectly. Use one of the
          links below to return to our main sections.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="#/" variant="accent" size="md">
            Go to homepage
          </Button>
          <Button href="#/services" variant="secondary" size="md">
            View all services
          </Button>
        </div>
      </div>
    </Section>
  );
}