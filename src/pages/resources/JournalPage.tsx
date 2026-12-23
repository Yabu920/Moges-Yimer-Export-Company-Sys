import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MEDIA } from '../../config/media';
import { JOURNAL_ARTICLES, type ArticleCategoryId } from '../../data/articles';
import { useLanguage } from '../../context/LanguageContext';
import { Hero } from '../../components/ui/Hero';
import { Section } from '../../components/ui/Section';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { SafeImage } from '../../components/ui/SafeImage';
import { EmptyState } from '../../components/ui/FeedbackStates';
import { Button } from '../../components/ui/Button';
import { IllustrativeMediaNote } from '../../components/ui/IllustrativeMediaNote';
import { PageMeta } from '../../components/ui/PageMeta';

const CATEGORIES: Array<{ id: ArticleCategoryId; label: { en: string; am: string } }> = [
  { id: 'all', label: { en: 'All Articles', am: 'ሁሉም ጽሁፎች' } },
  { id: 'origin', label: { en: 'Origin Guide', am: 'የመገኛ መመሪያ' } },
  { id: 'processing', label: { en: 'Processing', am: 'አዘገጃጀት' } },
  { id: 'export', label: { en: 'Export Guide', am: 'የኤክስፖርት መመሪያ' } },
  { id: 'quality', label: { en: 'Quality Assurance', am: 'የጥራት ቁጥጥር' } },
];

export function JournalPage() {
  const { t } = useLanguage();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<ArticleCategoryId>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return JOURNAL_ARTICLES.filter((article) => {
      if (category !== 'all' && article.categoryId !== category) return false;
      if (!q) return true;
      const hay = [
        article.title.en,
        article.title.am,
        article.excerpt.en,
        article.excerpt.am,
        article.categoryLabel.en,
        article.categoryLabel.am,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [query, category]);

  return (
    <>
      <PageMeta
        title={t({ en: 'Journal & News', am: 'መጽሔት እና ዜና' })}
        description={t({
          en: 'Educational field notes and practical export guides on Ethiopian coffee harvests, processing, grading, and shipping.',
          am: 'ስለ ኢትዮጵያ ቡና መኸር፣ ማቀነባበር፣ ጥራት ምርመራ እና ኤክስፖርት ትምህርታዊ መመሪያዎች።',
        })}
      />

      <Hero
        variant="compact"
        image={MEDIA.redCherries}
        imageAlt={t({
          en: 'Illustrative photograph of ripe Ethiopian coffee cherries',
          am: 'የበሰሉ ቀይ የቡና ፍሬዎች (ምሳሌያዊ ፎቶ)',
        })}
        eyebrow={t({ en: 'Resources', am: 'መረጃዎች' })}
        title={t({ en: 'Journal & Export Guides', am: 'መጽሔት እና የኤክስፖርት መመሪያዎች' })}
        subtitle={t({
          en: 'Practical guides on Ethiopian harvest timing, raised-bed drying, quality review, and international import planning.',
          am: 'ስለ የኢትዮጵያ መኸር ጊዜ፣ በአልጋ ላይ ማድረቅ፣ የጥራት ምርመራ እና የጭነት እቅድ ጠቃሚ መመሪያዎች።',
        })}
      />

      <Section tone="white" bordered spacing="sm">
        <Breadcrumbs
          items={[
            { label: t({ en: 'Home', am: 'መነሻ' }), to: '/' },
            { label: t({ en: 'Resources', am: 'መረጃዎች' }) },
            { label: t({ en: 'Journal & News', am: 'መጽሔት እና ዜና' }) },
          ]}
        />
      </Section>

      <Section tone="cool" spacing="lg">
        <div className="space-y-8">
          <div className="bg-white border border-border-cool rounded-sm p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="relative w-full lg:max-w-sm">
              <Search
                className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label={t({ en: 'Search journal articles', am: 'ጽሁፎችን ፈልግ' })}
                placeholder={t({
                  en: 'Search guides and notes...',
                  am: 'መመሪያዎችን እና ጽሁፎችን ፈልግ...',
                })}
                className="w-full pl-10 pr-4 py-2.5 rounded-sm border border-border-cool text-[14px] focus:border-emerald-brand"
              />
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label={t({ en: 'Filter articles by category', am: 'ጽሁፎችን በምድብ አጣራ' })}>
              {CATEGORIES.map((cat) => {
                const isSelected = category === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setCategory(cat.id)}
                    className={`px-3.5 py-2 text-[12px] font-semibold rounded-sm border whitespace-nowrap transition-colors cursor-pointer ${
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
          </div>

          {filtered.length === 0 ? (
            <EmptyState
              title={t({ en: 'No matching articles found', am: 'ተዛማጅ ጽሁፍ አልተገኘም' })}
              description={t({
                en: 'Try clearing your search or selecting another category.',
                am: 'እባክዎ የፍለጋ ቃልዎን ያጽዱ ወይም ሌላ ምድብ ይምረጡ።',
              })}
              action={
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setQuery('');
                    setCategory('all');
                  }}
                >
                  {t({ en: 'Reset filters', am: 'ማጣሪያ አጽዳ' })}
                </Button>
              }
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              {filtered.map((article) => (
                <article
                  key={article.id}
                  className="bg-white border border-border-cool rounded-sm overflow-hidden flex flex-col justify-between h-full hover:border-border-strong transition-colors group"
                >
                  <div>
                    <div className="aspect-[16/9] w-full overflow-hidden border-b border-border-cool bg-surface-cool">
                      <SafeImage
                        src={article.image}
                        alt={t(article.imageAlt)}
                        className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="p-6 space-y-3">
                      <div className="flex items-center gap-2 text-[12px] text-ink-muted">
                        <span className="font-semibold text-emerald-brand">
                          {t(article.categoryLabel)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{t(article.readTime)}</span>
                      </div>
                      <h2 className="font-display text-[28px] leading-[1.18] font-medium text-forest">
                        {t(article.title)}
                      </h2>
                      <p className="text-[14px] leading-[1.68] text-ink-muted">
                        {t(article.excerpt)}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6 pt-0">
                    <Link
                      to={`/resources/journal/${article.slug}`}
                      className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-forest hover:text-emerald-brand transition-colors"
                    >
                      <span>{t({ en: 'Read full guide', am: 'ሙሉ መመሪያውን ያንብቡ' })}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}

          <IllustrativeMediaNote />
        </div>
      </Section>
    </>
  );
}
