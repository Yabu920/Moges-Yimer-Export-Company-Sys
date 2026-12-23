import { ArrowLeft, Search } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Section } from '../components/ui/Section';
import { ButtonLink } from '../components/ui/Button';
import { PageMeta } from '../components/ui/PageMeta';

export function NotFoundPage() {
  const { t } = useLanguage();

  return (
    <Section tone="cool" spacing="lg" className="pt-32 md:pt-40 min-h-[70vh] flex items-center">
      <PageMeta
        title={t({ en: '404 — Page Not Found', am: '404 — ገጹ አልተገኘም' })}
        description={t({
          en: 'The requested page could not be found.',
          am: 'የጠየቁት ገጽ አልተገኘም።',
        })}
      />
      <div className="max-w-xl space-y-5">
        <p className="text-[12px] font-semibold tracking-[0.12em] uppercase text-gold-ink tabular-nums">
          404
        </p>
        <h1 className="font-display text-[40px] md:text-[52px] leading-[1.1] font-medium text-forest">
          {t({ en: 'Page not found', am: 'ገጹ አልተገኘም' })}
        </h1>
        <p className="text-[15px] md:text-[16px] leading-[1.65] text-ink-muted">
          {t({
            en: 'The page address you entered does not match a published route. Try returning home or searching our coffee profiles and guides.',
            am: 'የጠየቁት ገጽ አልተገኘም። ወደ መነሻ ገጽ ይመለሱ ወይም የሚፈልጉትን መረጃ ይፈልጉ።',
          })}
        </p>
        <div className="pt-2 flex flex-wrap gap-3">
          <ButtonLink to="/" variant="primary" size="md">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{t({ en: 'Return to Homepage', am: 'ወደ መነሻ ገጽ ይመለሱ' })}</span>
          </ButtonLink>
          <ButtonLink to="/search" variant="secondary" size="md">
            <Search className="w-4 h-4" aria-hidden="true" />
            <span>{t({ en: 'Search Website', am: 'ድረ-ገጽ ፈልግ' })}</span>
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
