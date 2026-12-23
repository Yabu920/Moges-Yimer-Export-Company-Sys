import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import type { CoffeeOffering } from '../../types/content';
import { ButtonLink } from '../ui/Button';
import { SafeImage } from '../ui/SafeImage';

interface CoffeeCardProps {
  coffee: CoffeeOffering;
}

export function CoffeeCard({ coffee }: CoffeeCardProps) {
  const { t } = useLanguage();

  return (
    <article className="bg-white border border-border-cool rounded-sm overflow-hidden flex flex-col justify-between h-full transition-colors duration-150 hover:border-border-strong group">
      <div>
        <div className="aspect-[4/3] w-full overflow-hidden border-b border-border-cool bg-surface-cool">
          <SafeImage
            src={coffee.image}
            alt={t(coffee.imageAlt)}
            className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
          />
        </div>

        <div className="p-6 pb-4 border-b border-border-cool space-y-2">
          <div className="flex items-center flex-wrap gap-x-2 gap-y-1 text-[12px] font-medium text-ink-muted">
            <span className="text-emerald-brand font-semibold">{t(coffee.region)}</span>
            <span aria-hidden="true">·</span>
            <span>{t(coffee.process)}</span>
          </div>
          <h3 className="font-display text-[26px] leading-[1.2] font-medium text-forest">
            {t(coffee.title)}
          </h3>
        </div>

        <div className="p-6 space-y-4">
          <p className="text-[14px] leading-[1.65] text-ink-muted">
            {t(coffee.profileDescription)}
          </p>
          <p className="text-[12px] font-medium text-ink-muted">
            {coffee.elevationRange} <span aria-hidden="true">·</span> {t(coffee.availabilityLabel)}
          </p>
        </div>
      </div>

      <div className="px-6 pb-6 pt-0 flex items-center gap-3">
        <ButtonLink to={`/coffee/catalog/${coffee.slug}`} variant="primary" size="sm" className="flex-1">
          <span>{t({ en: 'Explore Profile', am: 'ዝርዝር ይመልከቱ' })}</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </ButtonLink>
        <ButtonLink to={`/request-sample?profile=${coffee.slug}`} variant="secondary" size="sm">
          {t({ en: 'Sample', am: 'ናሙና' })}
        </ButtonLink>
      </div>
    </article>
  );
}
