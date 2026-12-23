import type { ReactNode } from 'react';

export type SectionTone = 'white' | 'cool' | 'forest';

interface SectionProps {
  id?: string;
  tone?: SectionTone;
  bordered?: boolean;
  spacing?: 'sm' | 'md' | 'lg';
  className?: string;
  children: ReactNode;
}

const TONE_CLASSES: Record<SectionTone, string> = {
  white: 'bg-surface-white text-ink',
  cool: 'bg-surface-cool text-ink',
  forest: 'bg-forest text-white',
};

const BORDER_CLASSES: Record<SectionTone, string> = {
  white: 'border-b border-border-cool',
  cool: 'border-b border-border-cool',
  forest: 'border-b border-white/15',
};

const SPACING_CLASSES = {
  sm: 'py-12 md:py-16',
  md: 'py-16 md:py-20',
  lg: 'py-16 md:py-24',
};

export function Section({
  id,
  tone = 'white',
  bordered = false,
  spacing = 'lg',
  className = '',
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`${TONE_CLASSES[tone]} ${bordered ? BORDER_CLASSES[tone] : ''} ${SPACING_CLASSES[spacing]} ${className}`}
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">{children}</div>
    </section>
  );
}

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  tone?: 'light' | 'dark';
  action?: ReactNode;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  tone = 'light',
  action,
  className = '',
}: SectionHeaderProps) {
  const eyebrowColor = tone === 'dark' ? 'text-[#7CD4B0]' : 'text-emerald-brand';
  const titleColor = tone === 'dark' ? 'text-white' : 'text-forest';
  const descColor = tone === 'dark' ? 'text-ink-on-dark' : 'text-ink-muted';

  return (
    <div
      className={`flex flex-col md:flex-row md:items-end justify-between gap-6 ${className}`}
    >
      <div className="max-w-2xl space-y-3">
        <p className={`text-xs font-semibold tracking-[0.12em] uppercase ${eyebrowColor}`}>
          {eyebrow}
        </p>
        <h2
          className={`font-display text-[32px] leading-[1.14] md:text-[42px] font-medium tracking-[-0.015em] ${titleColor}`}
        >
          {title}
        </h2>
        {description ? (
          <p className={`text-[15px] md:text-[16px] leading-[1.65] ${descColor}`}>
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
