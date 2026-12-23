import type { ReactNode } from 'react';
import { SafeImage } from './SafeImage';

interface HeroProps {
  image: string;
  imageAlt: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  actions?: ReactNode;
  aside?: ReactNode;
  bottomSlot?: ReactNode;
  variant?: 'cinematic' | 'compact';
}

export function Hero({
  image,
  imageAlt,
  eyebrow,
  title,
  subtitle,
  actions,
  aside,
  bottomSlot,
  variant = 'cinematic',
}: HeroProps) {
  const heightClass =
    variant === 'cinematic'
      ? 'min-h-[620px] md:min-h-[720px] lg:min-h-[780px] pt-28 pb-14 md:pt-36 md:pb-20'
      : 'min-h-[300px] md:min-h-[340px] pt-28 pb-14 md:pt-32 md:pb-16';

  return (
    <section className={`relative bg-forest text-white flex items-end overflow-hidden ${heightClass}`}>
      <SafeImage
        src={image}
        alt={imageAlt}
        loading="eager"
        decoding="sync"
        fetchPriority="high"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-55"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-forest via-forest/75 to-forest/45"
      />

      <div className="relative z-10 max-w-[1320px] mx-auto w-full px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          <div className={`${aside ? 'lg:col-span-7' : 'lg:col-span-9'} space-y-6`}>
            <div className="flex items-center gap-3">
              <span className="w-8 h-px bg-[#7CD4B0]" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#7CD4B0]">
                {eyebrow}
              </p>
            </div>
            <h1 className="font-display text-[38px] leading-[1.08] sm:text-[50px] lg:text-[64px] font-medium tracking-[-0.02em] text-white max-w-3xl">
              {title}
            </h1>
            <p className="text-[16px] md:text-[18px] leading-[1.65] text-ink-on-dark max-w-[60ch]">
              {subtitle}
            </p>
            {actions ? (
              <div className="flex flex-wrap items-center gap-3 pt-2">{actions}</div>
            ) : null}
          </div>

          {aside ? <div className="lg:col-span-5 flex lg:justify-end">{aside}</div> : null}
        </div>

        {bottomSlot ? <div className="mt-10 pt-6 border-t border-white/15">{bottomSlot}</div> : null}
      </div>
    </section>
  );
}
