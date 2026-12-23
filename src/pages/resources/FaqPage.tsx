import { useMemo, useState } from 'react';
import { MEDIA } from '../../config/media';
import { FAQ_ITEMS, type FaqCategoryId } from '../../data/resources';
import { useLanguage } from '../../context/LanguageContext';
import { Hero } from '../../components/ui/Hero';
import { Section } from '../../components/ui/Section';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { Accordion } from '../../components/ui/Accordion';
import { ButtonLink } from '../../components/ui/Button';
import { PageMeta } from '../../components/ui/PageMeta';

const CATEGORIES: Array<{ id: FaqCategoryId; label: { en: string; am: string } }> = [
  { id: 'all', label: { en: 'All Questions', am: 'ሁሉም ጥያቄዎች' } },
  { id: 'sourcing', label: { en: 'Sourcing & Coffee', am: 'አቅርቦት እና ቡና' } },
  { id: 'samples', label: { en: 'Samples & Evaluation', am: 'ናሙና እና ግምገማ' } },
  { id: 'shipping', label: { en: 'Packaging & Shipping', am: 'ማሸጊያ እና ጭነት' } },
  { id: 'documentation', label: { en: 'Documentation', am: 'ሰነዶች' } },
];

export function FaqPage() {
  const { t } = useLanguage();
  const [category, setCategory] = useState<FaqCategoryId>('all');

  const entries = useMemo(() => {
    const filtered =
      category === 'all' ? FAQ_ITEMS : FAQ_ITEMS.filter((item) => item.categoryId === category);
    return filtered.map((item) => ({
      id: item.id,
      kicker: t(item.categoryLabel),
      title: t(item.question),
      content: t(item.answer),
    }));
  }, [category, t]);

  return (
    <>
      <PageMeta
        title={t({ en: 'Frequently Asked Questions', am: 'ተደጋጋሚ ጥያቄዎች' })}
        description={t({
          en: 'Answers to common buyer questions covering sourcing, green coffee samples, export packaging, shipping terms, and documentation.',
          am: 'ስለ አቅርቦት፣ ናሙና፣ ማሸጊያ፣ ጭነት እና ሰነዶች ለተለመዱ የገዢ ጥያቄዎች መልሶች።',
        })}
      />

      <Hero
        variant="compact"
        image={MEDIA.heroHighlands}
        imageAlt={t({
          en: 'Illustrative photograph of Ethiopian highland coffee slopes',
          am: 'የኢትዮጵያ ከፍተኛ ቦታዎች (ምሳሌያዊ ፎቶ)',
        })}
        eyebrow={t({ en: 'Resources', am: 'መረጃዎች' })}
        title={t({ en: 'Frequently Asked Questions', am: 'ተደጋጋሚ ጥያቄዎች' })}
        subtitle={t({
          en: 'Clear answers about regional coffee profiles, sample evaluation, packaging formats, and international export logistics.',
          am: 'ስለ ክልል መገለጫዎች፣ የናሙና ግምገማ፣ ማሸጊያ እና ዓለም አቀፍ የኤክስፖርት ጭነት ግልጽ መልሶች።',
        })}
      />

      <Section tone="white" bordered spacing="sm">
        <Breadcrumbs
          items={[
            { label: t({ en: 'Home', am: 'መነሻ' }), to: '/' },
            { label: t({ en: 'Resources', am: 'መረጃዎች' }) },
            { label: t({ en: 'FAQ', am: 'ተደጋጋሚ ጥያቄዎች' }) },
          ]}
        />
      </Section>

      <Section tone="cool" spacing="lg">
        <div className="max-w-4xl space-y-8">
          <div
            role="tablist"
            aria-label={t({ en: 'Filter FAQs by category', am: 'ጥያቄዎችን በምድብ አጣራ' })}
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((cat) => {
              const isSelected = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setCategory(cat.id)}
                  className={`px-4 py-2 text-[13px] font-semibold rounded-sm border whitespace-nowrap transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-forest border-forest text-white'
                      : 'bg-white border-border-cool text-ink-muted hover:border-emerald-brand hover:text-forest'
                  }`}
                >
                  {t(cat.label)}
                </button>
              );
            })}
          </div>

          <Accordion entries={entries} />

          <div className="bg-white border border-border-cool rounded-sm p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="font-display text-[24px] font-medium text-forest">
                {t({ en: 'Have a different sourcing question?', am: 'ሌላ ጥያቄ አለዎት?' })}
              </h2>
              <p className="text-[14px] text-ink-muted">
                {t({
                  en: 'Review the Buyer Center or inspect our Contact form blueprint.',
                  am: 'የገዢዎች ማዕከልን ወይም የመገናኛ ገጽን ይመልከቱ።',
                })}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <ButtonLink to="/contact" variant="primary" size="sm">
                {t({ en: 'Contact Page', am: 'ያግኙን' })}
              </ButtonLink>
              <ButtonLink to="/buyer-center" variant="secondary" size="sm">
                {t({ en: 'Buyer Center', am: 'የገዢዎች ማዕከል' })}
              </ButtonLink>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
