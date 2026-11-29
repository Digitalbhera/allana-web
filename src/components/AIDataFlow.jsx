import React from 'react';
import {
  Globe,
  Database,
  Share2,
  MessageSquare,
  Cpu,
  Bot,
  BarChart3,
  TrendingUp,
} from 'lucide-react';

const INPUT_NODES = [
  { id: 'web', label: 'Web & Apps', sub: 'Customer touchpoints', Icon: Globe },
  { id: 'erp', label: 'Operations Data', sub: 'ERP, POS & sheets', Icon: Database },
  { id: 'social', label: 'Social Channels', sub: 'Ads & brand reach', Icon: Share2 },
  { id: 'inquiries', label: 'WhatsApp Desk', sub: 'Live client requests', Icon: MessageSquare },
];

const OUTPUT_NODES = [
  { id: 'software', label: 'Custom Software', sub: 'Automated workflows', Icon: Cpu },
  { id: 'ai', label: 'AI Assistants', sub: 'Document & chat AI', Icon: Bot },
  { id: 'dashboards', label: 'KPI Dashboards', sub: 'Daily margin views', Icon: BarChart3 },
  { id: 'leads', label: 'Qualified Leads', sub: 'Tracked inquiries', Icon: TrendingUp },
];

// Coordinates matched to a 640x360 viewBox for curved moving data beams
const LEFT_PATHS = [
  'M 136 52 C 215 52, 225 162, 286 172',
  'M 136 136 C 215 136, 225 174, 286 178',
  'M 136 220 C 215 220, 225 186, 286 184',
  'M 136 304 C 215 304, 225 198, 286 190',
];

const RIGHT_PATHS = [
  'M 354 172 C 415 162, 425 52, 504 52',
  'M 354 178 C 415 174, 425 136, 504 136',
  'M 354 184 C 415 186, 425 220, 504 220',
  'M 354 190 C 415 198, 425 304, 504 304',
];

export function AIDataFlow() {
  return (
    <div
      className="relative rounded-2xl bg-surface-1 border border-line p-4 sm:p-6 overflow-hidden"
      aria-label="Diagram showing business data moving through the Allana Web AI core into software, AI assistants, dashboards, and leads"
    >
      {/* Subtle architectural dot grid in background */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-60 text-line"
      >
        <defs>
          <pattern
            id="ai-grid-dots"
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="1" fill="currentColor" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#ai-grid-dots)" />
      </svg>

      {/* Header bar inside system visualization */}
      <div className="relative z-10 flex items-center justify-between border-b border-line pb-3.5 mb-5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-teal motion-safe:animate-pulse" />
          <span className="text-xs font-semibold text-ink-primary">
            Allana AI &amp; Data Architecture
          </span>
        </div>
        <span className="rounded-md bg-teal-subtle border border-teal-border px-2.5 py-0.5 text-xs font-medium text-teal-text">
          Live data flow
        </span>
      </div>

      {/* Desktop & tablet interactive-looking SVG + node network */}
      <div className="relative z-10 hidden sm:block">
        <div className="relative h-[340px] w-full">
          {/* Animated SVG data cables and travelling data packets */}
          <svg
            aria-hidden="true"
            viewBox="0 0 640 360"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            {/* Static track cables */}
            {[...LEFT_PATHS, ...RIGHT_PATHS].map((d, idx) => (
              <path
                key={`track-${idx}`}
                d={d}
                fill="none"
                className="stroke-line-strong"
                strokeWidth="1.5"
              />
            ))}

            {/* Animated dashed streams moving into the AI core */}
            {LEFT_PATHS.map((d, idx) => (
              <g key={`in-${idx}`}>
                <path
                  d={d}
                  fill="none"
                  className={`stroke-teal ${
                    idx % 2 === 0
                      ? 'motion-safe:animate-data-flow'
                      : 'motion-safe:animate-data-flow-slow'
                  }`}
                  strokeWidth="2"
                  strokeDasharray="6 18"
                  strokeLinecap="round"
                />
                <circle
                  r="3.2"
                  className={`motion-reduce:hidden ${
                    idx === 1 ? 'fill-saffron' : 'fill-teal-text'
                  }`}
                >
                  <animateMotion
                    dur={`${2.6 + idx * 0.45}s`}
                    repeatCount="indefinite"
                    path={d}
                  />
                </circle>
              </g>
            ))}

            {/* Animated dashed streams moving out to business systems */}
            {RIGHT_PATHS.map((d, idx) => (
              <g key={`out-${idx}`}>
                <path
                  d={d}
                  fill="none"
                  className={`stroke-teal-text ${
                    idx % 2 === 0
                      ? 'motion-safe:animate-data-flow-slow'
                      : 'motion-safe:animate-data-flow'
                  }`}
                  strokeWidth="2"
                  strokeDasharray="6 18"
                  strokeLinecap="round"
                />
                <circle
                  r="3.2"
                  className={`motion-reduce:hidden ${
                    idx === 2 ? 'fill-saffron' : 'fill-teal'
                  }`}
                >
                  <animateMotion
                    dur={`${2.8 + idx * 0.4}s`}
                    begin="0.6s"
                    repeatCount="indefinite"
                    path={d}
                  />
                </circle>
              </g>
            ))}
          </svg>

          {/* Left column: Business Data Inputs */}
          <div className="absolute left-0 top-0 bottom-0 flex w-[148px] flex-col justify-between py-2">
            {INPUT_NODES.map(({ id, label, sub, Icon }) => (
              <div
                key={id}
                className="flex items-center gap-2.5 rounded-lg bg-canvas border border-line px-3 py-2"
              >
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-teal-subtle text-teal-text">
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-ink-primary">
                    {label}
                  </p>
                  <p className="truncate text-[11px] text-ink-muted">{sub}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Center hub: Allana AI Core */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="relative flex items-center justify-center">
              <div className="absolute h-28 w-28 rounded-full border border-teal-border bg-teal-subtle/60 motion-safe:animate-core-pulse" />
              <div className="relative flex h-24 w-24 flex-col items-center justify-center rounded-2xl bg-canvas border-2 border-teal-text px-2 text-center">
                <svg
                  width="26"
                  height="26"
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
                <span className="mt-1 font-display text-xs font-bold text-ink-primary leading-tight">
                  AI Core
                </span>
              </div>
            </div>
          </div>

          {/* Right column: Automated Business Outputs */}
          <div className="absolute right-0 top-0 bottom-0 flex w-[152px] flex-col justify-between py-2">
            {OUTPUT_NODES.map(({ id, label, sub, Icon }) => (
              <div
                key={id}
                className="flex items-center gap-2.5 rounded-lg bg-canvas border border-line px-3 py-2"
              >
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-surface-2 text-ink-primary">
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-ink-primary">
                    {label}
                  </p>
                  <p className="truncate text-[11px] text-ink-muted">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Compact mobile view (under 640px) */}
      <div className="relative z-10 sm:hidden space-y-4">
        <div className="grid grid-cols-2 gap-2.5">
          {INPUT_NODES.map(({ id, label, Icon }) => (
            <div
              key={id}
              className="flex items-center gap-2 rounded-lg bg-canvas border border-line px-3 py-2"
            >
              <Icon className="h-4 w-4 text-teal-text shrink-0" aria-hidden="true" />
              <span className="text-xs font-medium text-ink-primary">{label}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center py-1">
          <div className="inline-flex items-center gap-2.5 rounded-xl bg-canvas border-2 border-teal-text px-4 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-saffron" />
            <span className="font-display text-sm font-bold text-ink-primary">
              Allana AI &amp; Data Core
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {OUTPUT_NODES.map(({ id, label, Icon }) => (
            <div
              key={id}
              className="flex items-center gap-2 rounded-lg bg-canvas border border-line px-3 py-2"
            >
              <Icon className="h-4 w-4 text-ink-primary shrink-0" aria-hidden="true" />
              <span className="text-xs font-medium text-ink-primary">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer pipeline labels */}
      <div className="relative z-10 mt-5 pt-3.5 border-t border-line flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
        <span>Data Ingest</span>
        <span aria-hidden="true">→</span>
        <span>Clean &amp; Model</span>
        <span aria-hidden="true">→</span>
        <span>AI Workflows</span>
        <span aria-hidden="true">→</span>
        <span className="font-medium text-teal-text">Operational Output</span>
      </div>
    </div>
  );
}