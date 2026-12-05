import type { ReactNode } from 'react';
import { cn } from '../lib/cn';

export type ButtonVariant = 'solid' | 'outline';

const BASE =
  'group inline-flex min-h-12 select-none items-center justify-center gap-2.5 rounded-full px-6 py-3 font-display text-sm font-bold tracking-wide transition-colors duration-200';

const VARIANTS: Record<ButtonVariant, string> = {
  solid: 'bg-teal text-bg hover:bg-peach',
  outline: 'border border-fg/25 text-fg hover:border-peach hover:text-peach',
};

interface LinkButtonProps {
  href: string;
  variant?: ButtonVariant;
  icon?: ReactNode;
  /** Opens in a new tab with safe rel attributes. */
  external?: boolean;
  className?: string;
  children: ReactNode;
}

/** A real <a> that looks like a button. Use `external` for off-site links. */
export function LinkButton({ href, variant = 'solid', icon, external = false, className, children }: LinkButtonProps) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={cn(BASE, VARIANTS[variant], className)}
    >
      {children}
      {icon && (
        <span
          aria-hidden="true"
          className="inline-flex transition-transform duration-200 group-hover:translate-x-0.5"
        >
          {icon}
        </span>
      )}
    </a>
  );
}
