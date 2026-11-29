import React, { useState } from 'react';

export function TeamCard({ member, featured = false, onSelect }) {
  const [imgError, setImgError] = useState(false);

  return (
    <article
      className={`bg-canvas border border-line rounded-xl overflow-hidden flex flex-col ${
        featured ? 'lg:flex-row lg:items-stretch' : ''
      }`}
    >
      <div
        className={`relative bg-surface-2 overflow-hidden shrink-0 aspect-[4/5] ${
          featured ? 'w-full sm:w-72 lg:w-80' : 'w-full'
        }`}
      >
        {!imgError ? (
          <img
            src={member.image}
            alt={`${member.name}, ${member.title} at Allana Web`}
            width={400}
            height={500}
            loading={featured ? 'eager' : 'lazy'}
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div
            role="img"
            aria-label={`${member.name} portrait placeholder`}
            className="flex h-full w-full flex-col items-center justify-center bg-surface-2 border-b lg:border-b-0 lg:border-r border-line p-6 text-center"
          >
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-teal-subtle border border-teal-border">
              <span className="font-display text-2xl font-bold text-teal-text tracking-wide">
                {member.initials}
              </span>
            </div>
            <span className="mt-3 text-xs font-medium text-ink-muted">
              Add photo to public/images/
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
        <div>
          <p className="text-sm font-semibold text-teal-text">{member.title}</p>
          <h2
            className={`mt-1 font-display font-bold text-ink-primary ${
              featured ? 'text-2xl sm:text-3xl' : 'text-xl'
            }`}
          >
            {member.name}
          </h2>
          <p className="mt-1 text-xs text-ink-muted">
            {member.department} · {member.location}
          </p>
          <p className="mt-4 text-sm sm:text-base text-ink-secondary leading-relaxed max-w-[60ch]">
            {member.shortBio}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-line">
          <button
            type="button"
            onClick={() => onSelect(member)}
            className="text-sm font-semibold text-teal-text hover:text-ink-primary underline decoration-saffron decoration-2 underline-offset-4 transition-colors"
          >
            Read full profile for {member.name}
          </button>
        </div>
      </div>
    </article>
  );
}