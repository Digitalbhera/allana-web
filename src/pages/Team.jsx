import React, { useState } from 'react';
import { Check } from 'lucide-react';
import {
  CEO_PROFILE,
  STAFF_PROFILES,
  TEAM_ROLES,
} from '../data/team.js';
import { Section } from '../components/Section.jsx';
import { Breadcrumbs } from '../components/Breadcrumbs.jsx';
import { TeamCard } from '../components/TeamCard.jsx';
import { Modal } from '../components/Modal.jsx';

export function Team() {
  const [activeRole, setActiveRole] = useState('All');
  const [selectedMember, setSelectedMember] = useState(null);

  const filteredStaff =
    activeRole === 'All'
      ? STAFF_PROFILES
      : STAFF_PROFILES.filter((member) => member.department === activeRole);

  return (
    <>
      <section className="bg-canvas border-b border-line pt-12 pb-14 sm:pt-16 sm:pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[{ label: 'Home', href: '#/' }, { label: 'Team' }]}
          />
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-ink-primary max-w-3xl">
            Leadership and specialists
          </h1>
          <p className="mt-5 text-lg text-ink-secondary leading-relaxed max-w-[60ch]">
            The team leading software engineering, AI and machine learning, data
            systems, and social media growth at Allana Web in Dubai.
          </p>
        </div>
      </section>

      {/* Featured CEO Profile */}
      <Section bg="surface1" borderBottom ariaLabelledby="leadership-heading">
        <h2
          id="leadership-heading"
          className="font-display text-2xl font-bold text-ink-primary mb-6"
        >
          Leadership
        </h2>
        <TeamCard
          member={CEO_PROFILE}
          featured
          onSelect={(member) => setSelectedMember(member)}
        />
      </Section>

      {/* Staff Directory with Role Filter */}
      <Section bg="canvas" ariaLabelledby="specialists-heading">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <h2
              id="specialists-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-ink-primary"
            >
              Engineering, AI &amp; Growth team
            </h2>
            <p className="mt-1 text-sm text-ink-secondary">
              Select any team member to view their full background and focus
              areas.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter team by department"
            className="flex flex-wrap gap-2"
          >
            {TEAM_ROLES.map((role) => {
              const isSelected = activeRole === role;
              return (
                <button
                  key={role}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveRole(role)}
                  className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors border ${
                    isSelected
                      ? 'bg-teal-text text-canvas border-teal-text font-semibold'
                      : 'bg-surface-1 text-ink-secondary border-line hover:bg-surface-2 hover:text-ink-primary'
                  }`}
                >
                  {role}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredStaff.map((member) => (
            <TeamCard
              key={member.id}
              member={member}
              onSelect={(person) => setSelectedMember(person)}
            />
          ))}
        </div>
      </Section>

      {/* Profile Detail Modal */}
      <Modal
        isOpen={Boolean(selectedMember)}
        onClose={() => setSelectedMember(null)}
        title={selectedMember ? selectedMember.name : ''}
      >
        {selectedMember && (
          <div className="space-y-5">
            <div>
              <p className="text-sm font-semibold text-teal-text">
                {selectedMember.title}
              </p>
              <p className="text-xs text-ink-muted mt-0.5">
                {selectedMember.department} · {selectedMember.location}
              </p>
            </div>

            <p className="text-base text-ink-secondary leading-relaxed">
              {selectedMember.fullBio}
            </p>

            <div>
              <h3 className="font-display text-base font-semibold text-ink-primary">
                Primary focus areas
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-ink-secondary">
                {selectedMember.focusAreas.map((area) => (
                  <li key={area} className="flex items-start gap-2.5">
                    <Check
                      className="h-4 w-4 text-teal-text shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}