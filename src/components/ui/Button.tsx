import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';

export type ButtonVariant = 'primary' | 'emerald' | 'secondary' | 'outlineDark' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface SharedProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-forest text-white hover:bg-forest-soft border border-forest',
  emerald:
    'bg-emerald-brand text-white hover:bg-emerald-hover border border-emerald-brand',
  secondary:
    'bg-white text-forest hover:bg-surface-cool border border-border-cool',
  outlineDark:
    'bg-transparent text-white hover:bg-white/10 border border-white/35',
  ghost:
    'bg-transparent text-forest hover:text-emerald-brand border border-transparent px-0',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-[13px] min-h-[38px]',
  md: 'px-5 py-2.5 text-[14px] min-h-[42px]',
  lg: 'px-7 py-3.5 text-[14px] min-h-[48px]',
};

function composeClassName(variant: ButtonVariant, size: ButtonSize, className: string): string {
  return [
    'inline-flex items-center justify-center gap-2 rounded-sm font-semibold tracking-[0.01em] whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-brand disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer',
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className,
  ]
    .filter(Boolean)
    .join(' ');
}

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  children,
  ...props
}: SharedProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={composeClassName(variant, size, className)} {...props}>
      {children}
    </button>
  );
}

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  className = '',
  to,
  children,
}: SharedProps & { to: string }) {
  return (
    <Link to={to} className={composeClassName(variant, size, className)}>
      {children}
    </Link>
  );
}
