import React from 'react';

const VARIANT_CLASSES = {
  accent:
    'bg-saffron text-saffron-ink font-semibold hover:bg-saffron-hover border border-saffron',
  primary:
    'bg-teal-text text-canvas font-semibold hover:bg-teal-hover border border-teal-text',
  secondary:
    'bg-canvas text-ink-primary font-medium hover:bg-surface-2 border border-line-strong',
  ghost:
    'bg-transparent text-ink-secondary font-medium hover:text-ink-primary hover:bg-surface-1 border border-transparent',
};

const SIZE_CLASSES = {
  sm: 'px-3.5 py-2 text-sm',
  md: 'px-5 py-2.5 text-sm sm:text-base',
  lg: 'px-6 py-3.5 text-base',
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  type = 'button',
  external = false,
  className = '',
  ...rest
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-lg transition-colors duration-150 ${
    VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary
  } ${SIZE_CLASSES[size] || SIZE_CLASSES.md} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        className={classes}
        {...(external
          ? { target: '_blank', rel: 'noopener noreferrer' }
          : {})}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} {...rest}>
      {children}
    </button>
  );
}