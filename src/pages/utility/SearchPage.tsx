import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { COFFEE_PROFILES } from '../../data/coffeeProfiles';
import { JOURNAL_ARTICLES } from '../../data/articles';
import { FAQ_ITEMS } from '../../data/resources';
import { ORIGIN_REGIONS } from '../../data/homepage';
import { useLanguage } from '../../context/LanguageContext';
import { Section } from '../../components/ui/Section';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { EmptyState } from '../../components/ui/FeedbackStates';
import { PageMeta } from '../../components/ui/PageMeta';

type SearchTab = 'all' | 'coffee' | 'journal' | 'origins' | 'faq';

interface SearchEntry {
  id: string;
  type: Exclude<SearchTab, 'all'>;
  typeLabel: { en: string; am: string };
  title: string;
  snippet: string;
  to: string;
}

export function SearchPage() {
  const { t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [tab, setTab] = useState<SearchTab>('all');

  const indexEntries = useMemo<SearchEntry[]>(() => {
    const coffeeEntries: SearchEntry[] = COFFEE_PROFILES.map((item) => ({
      id: `coffee-${item.id}`,
      type: 'coffee',
      typeLabel: { en: 'Coffee Profile', am: 'የቡና መገለጫ' },
      title: t(item.title),
      snippet: t(item.shortDescription),
      to: `/coffee/catalog/${item.slug}`,
    }));

    const articleEntries: SearchEntry[] = JOURNAL_ARTICLES.map((item) => ({
      id: `article-${item.id}`,
      type: 'journal',
      typeLabel: { en: 'Journal Guide', am: 'የመጽሔት መመሪያ' },
      title: t(item.title),
      snippet: t(item.excerpt),
      to: `/resources/journal/${item.slug}`,
    }));

    const originEntries: SearchEntry[] = ORIGIN_REGIONS.map((item) => ({
      id: `origin-${item.id}`,
      type: 'origins',
      typeLabel: { en: 'Coffee Origin', am: 'የቡና መገኛ' },
      title: t(item.name),
      snippet: t(item.description),
      to: `/coffee/catalog?region=${item.id}`,
    }));

    const faqEntries: SearchEntry[] = FAQ_ITEMS.map((item) => ({
      id: `faq-${item.id}`,
      type: 'faq',
      typeLabel: { en: 'FAQ', am: 'ጥያቄ እና መልስ' },
      title: t(item.question),
      snippet: t(item.answer),
      to: '/resources/faq',
    }));

    return [...coffeeEntries, ...originEntries, ...articleEntries, ...faqEntries];
  }, [t]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return indexEntries.filter((entry) => {
      if (tab !== 'all' && entry.type !== tab) return false;
      if (!q) return true;
      return `${entry.title} ${entry.snippet} ${t(entry.typeLabel)}`.toLowerCase().includes(q);
    });
  }, [indexEntries, query, tab, t]);

  const tabs: Array<{ id: SearchTab; label: { en: string; am: string } }> = [
    { id: 'all', label: { en: 'All', am: 'ሁሉም' } },
    { id: 'coffee', label: { en: 'Coffee', am: 'ቡና' } },
    { id: 'origins', label: { en: 'Origins', am: 'መገኛዎች' } },
    { id: 'journal', label: { en: 'Journal', am: 'መጽሔት' } },
    { id: 'faq', label: { en: 'FAQ', am: 'ጥያቄዎች' } },
  ];

  return (
    <>
      <PageMeta
        title={t({ en: 'Search Website', am: 'ድረ-ገጽ ፍለጋ' })}
        description={t({
          en: 'Search published Ethiopian coffee regional profiles, origin regions, journal guides, and FAQs.',
          am: 'የቡና መገለጫዎችን፣ መገኛዎችን፣ መመሪያዎችን እና ተደጋጋሚ ጥያቄዎችን ይፈልጉ።',
        })}
      />

      <Section tone="cool" bordered spacing="lg" className="pt-28 md:pt-36">
        <div className="max-w-4xl space-y-6">
          <Breadcrumbs
            items={[
              { label: t({ en: 'Home', am: 'መነሻ' }), to: '/' },
              { label: t({ en: 'Search', am: 'ፍለጋ' }) },
            ]}
          />
          <h1 className="font-display text-[36px] md:text-[48px] leading-[1.1] font-medium text-forest">
            {t({ en: 'Search Published Content', am: 'የታተሙ መረጃዎችን ይፈልጉ' })}
          </h1>
          <div className="relative">
            <Search
              className="w-5 h-5 text-ink-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                const next = e.target.value;
                setQuery(next);
                setSearchParams(next ? { q: next } : {}, { replace: true });
              }}
              aria-label={t({ en: 'Search query', am: 'የፍለጋ ቃል' })}
              placeholder={t({
                en: 'Search Yirgacheffe, natural, Djibouti, samples, drying...',
                am: 'ይርጋጨፌ፣ ተፈጥሯዊ፣ ጅቡቲ፣ ናሙና ይፈልጉ...',
              })}
              className="w-full pl-12 pr-4 py-3.5 bg-white border border-border-cool rounded-sm text-[15px] text-ink focus:border-emerald-brand"
            />
          </div>
        </div>
      </Section>

      <Section tone="white" spacing="lg">
        <div className="max-w-4xl space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-cool pb-4">
            <div className="flex flex-wrap gap-2" role="tablist">
              {tabs.map((item) => {
                const active = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setTab(item.id)}
                    className={`px-3.5 py-1.5 text-[12px] font-semibold rounded-sm border transition-colors cursor-pointer ${
                      active
                        ? 'bg-forest border-forest text-white'
                        : 'bg-white border-border-cool text-ink-muted hover:border-emerald-brand'
                    }`}
                  >
                    {t(item.label)}
                  </button>
                );
              })}
            </div>
            <p className="text-[13px] text-ink-muted tabular-nums">
              {results.length} {t({ en: 'results', am: 'ውጤቶች' })}
            </p>
          </div>

          {results.length === 0 ? (
            <EmptyState
              title={t({ en: 'No matching results', am: 'ምንም ተዛማጅ ውጤት አልተገኘም' })}
              description={t({
                en: 'Try broader keywords or switch to another content category.',
                am: 'ሌላ የፍለጋ ቃል ይሞክሩ ወይም ምድብ ይቀይሩ።',
              })}
            />
          ) : (
            <div className="divide-y divide-border-cool border border-border-cool rounded-sm">
              {results.map((entry) => (
                <Link
                  key={entry.id}
                  to={entry.to}
                  className="block p-5 sm:p-6 hover:bg-surface-cool transition-colors space-y-1.5"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-emerald-brand">
                    {t(entry.typeLabel)}
                  </p>
                  <h2 className="font-display text-[24px] leading-[1.2] font-medium text-forest">
                    {entry.title}
                  </h2>
                  <p className="text-[14px] leading-[1.6] text-ink-muted line-clamp-2">
                    {entry.snippet}
                  </p>
                  <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-forest pt-1">
                    <span>{t({ en: 'Open page', am: 'ገጹን ክፈት' })}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </Section>
    </>
  );
}
