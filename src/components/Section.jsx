import React from 'react';

const BG_CLASSES = {
  canvas: 'bg-canvas',
  surface1: 'bg-surface-1',
  surface2: 'bg-surface-2',
};

export function Section({
  children,
  bg = 'canvas',
  borderTop = false,
  borderBottom = false,
  className = '',
  id,
  ariaLabelledby,
}) {
  const borderClasses = `${borderTop ? 'border-t border-line' : ''} ${
    borderBottom ? 'border-b border-line' : ''
  }`;

  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledby}
      className={`${BG_CLASSES[bg] || BG_CLASSES.canvas} ${borderClasses} py-16 sm:py-24 ${className}`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}