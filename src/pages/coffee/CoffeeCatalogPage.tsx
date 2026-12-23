import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { MEDIA } from '../../config/media';
import { useLanguage } from '../../context/LanguageContext';
import {
  COFFEE_PROFILES,
  type ProcessFilter,
  type RegionFilter,
} from '../../data/coffeeProfiles';
import { Hero } from '../../components/ui/Hero';
import { Section } from '../../components/ui/Section';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { Button, ButtonLink } from '../../components/ui/Button';
import { SafeImage } from '../../components/ui/SafeImage';
import { EmptyState } from '../../components/ui/FeedbackStates';
import { IllustrativeMediaNote } from '../../components/ui/IllustrativeMediaNote';
import { PageMeta } from '../../components/ui/PageMeta';

const REGION_OPTIONS: Array<{ id: RegionFilter; label: { en: string; am: string } }> = [
  { id: 'all', label: { en: 'All Regions', am: 'ሁሉም ክልሎች' } },
  { id: 'southwest', label: { en: 'Southwestern Ethiopia', am: 'ደቡብ ምዕራብ' } },
  { id: 'yirgacheffe', label: { en: 'Yirgacheffe', am: 'ይርጋጨፌ' } },
  { id: 'guji', label: { en: 'Guji Zone', am: 'ጉጂ' } },
  { id: 'sidama', label: { en: 'Sidama', am: 'ሲዳማ' } },
];

const PROCESS_OPTIONS: Array<{ id: ProcessFilter; label: { en: string; am: string } }> = [
  { id: 'all', label: { en: 'All Processes', am: 'ሁሉም አዘገጃጀቶች' } },
  { id: 'washed', label: { en: 'Washed', am: 'የታጠበ' } },
  { id: 'natural', label: { en: 'Natural', am: 'ተፈጥሯዊ' } },
  { id: 'both', label: { en: 'Washed & Natural', am: 'ሁለቱም' } },
];

export function CoffeeCatalogPage() {
  const { t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialRegion = (searchParams.get('region') as RegionFilter) || 'all';
  const initialProcess = (searchParams.get('process') as ProcessFilter) || 'all';

  const [query, setQuery] = useState('');
  const [regionFilter, setRegionFilter] = useState<RegionFilter>(
    REGION_OPTIONS.some((o) => o.id === initialRegion) ? initialRegion : 'all'
  );
  const [processFilter, setProcessFilter] = useState<ProcessFilter>(
    PROCESS_OPTIONS.some((o) => o.id === initialProcess) ? initialProcess : 'all'
  );

  const updateRegion = (next: RegionFilter) => {
    setRegionFilter(next);
    const params = new URLSearchParams(searchParams);
    if (next === 'all') params.delete('region');
    else params.set('region', next);
    setSearchParams(params, { replace: true });
  };

  const updateProcess = (next: ProcessFilter) => {
    setProcessFilter(next);
    const params = new URLSearchParams(searchParams);
    if (next === 'all') params.delete('process');
    else params.set('process', next);
    setSearchParams(params, { replace: true });
  };

  const filteredProfiles = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return COFFEE_PROFILES.filter((profile) => {
      if (regionFilter !== 'all' && profile.regionId !== regionFilter) return false;
      if (processFilter !== 'all' && profile.processCategory !== processFilter) return false;
      if (!normalized) return true;
      const haystack = [
        profile.title.en,
        profile.title.am,
        profile.regionName.en,
        profile.regionName.am,
        profile.processLabel.en,
        profile.processLabel.am,
        profile.typicalCupProfile.en,
        profile.typicalCupProfile.am,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalized);
    });
  }, [query, regionFilter, processFilter]);

  const resetFilters = () => {
    setQuery('');
    setRegionFilter('all');
    setProcessFilter('all');
    setSearchParams({}, { replace: true });
  };

  return (
    <>
      <PageMeta
        title={t({ en: 'Coffee Catalog — Regional Reference Profiles', am: 'የቡና ዝርዝር — የክልል መገለጫዎች' })}
        description={t({
          en: 'Explore washed and natural Ethiopian Arabica regional reference profiles across Southwestern Ethiopia, Yirgacheffe, Guji, and Sidama.',
          am: 'በደቡብ ምዕራብ ኢትዮጵያ፣ ይርጋጨፌ፣ ጉጂ እና ሲዳማ የታጠቡ እና የተፈጥሮ አረቢካ ቡና መገለጫዎችን ያስሱ።',
        })}
      />

      <Hero
        variant="compact"
        image={MEDIA.washedGreenBeans}
        imageAlt={t({
          en: 'Illustrative photograph of washed Ethiopian green coffee beans in a sample tray',
          am: 'በነጭ ትሪ ውስጥ ያሉ አረንጓዴ ቡና ፍሬዎች (ምሳሌያዊ ፎቶ)',
        })}
        eyebrow={t({ en: 'Our Coffee', am: 'ቡናዎቻችን' })}
        title={t({ en: 'Ethiopian Coffee Profiles', am: 'የኢትዮጵያ ቡና መገለጫዎች' })}
        subtitle={t({
          en: 'Browse representative washed and natural Arabica profiles by growing region and preparation style.',
          am: 'በመገኛ አካባቢ እና በአዘገጃጀት ዘዴ የታጠቡ እና የተፈጥሮ አረቢካ መገለጫዎችን ይመልከቱ።',
        })}
      />

      <Section tone="white" bordered spacing="md">
        <div className="space-y-6">
          <Breadcrumbs
            items={[
              { label: t({ en: 'Home', am: 'መነሻ' }), to: '/' },
              { label: t({ en: 'Our Coffee', am: 'ቡናዎቻችን' }) },
              { label: t({ en: 'Coffee Catalog', am: 'የቡና ዝርዝር' }) },
            ]}
          />

          <div className="bg-surface-cool border border-border-cool rounded-sm p-5 text-[13px] leading-[1.6] text-ink-muted">
            <strong className="text-forest">
              {t({ en: 'Reference Profiles Notice:', am: 'የመገለጫ ማሳሰቢያ፡' })}
            </strong>{' '}
            {t({
              en: 'Entries below are educational regional coffee profiles illustrating typical Ethiopian cup character—not live commercial inventory or binding offers. Actual seasonal lot lists, moisture specs, and pricing are confirmed directly upon inquiry.',
              am: 'ከታች የቀረቡት ትምህርታዊ የክልል ቡና መገለጫዎች እንጂ ወቅታዊ የንግድ ክምችት አይደሉም። ትክክለኛው የምርት ዝርዝር እና ዋጋ በጥያቄ ይረጋገጣል።',
            })}
          </div>
        </div>
      </Section>

      {/* Filters + Catalog Grid */}
      <Section tone="cool" spacing="lg">
        <div className="space-y-8">
          {/* Search & Filter Controls */}
          <div className="bg-white border border-border-cool rounded-sm p-5 md:p-6 space-y-5">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
              <div className="lg:col-span-5">
                <label htmlFor="catalog-search" className="block text-[12px] font-semibold uppercase tracking-[0.06em] text-forest mb-1.5">
                  {t({ en: 'Search Profiles', am: 'መገለጫ ፈልግ' })}
                </label>
                <div className="relative">
                  <Search
                    className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="catalog-search"
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={t({
                      en: 'Search by region, process, or tasting note...',
                      am: 'በክልል፣ አዘገጃጀት ወይም ጣዕም ይፈልጉ...',
                    })}
                    className="w-full pl-10 pr-4 py-2.5 rounded-sm border border-border-cool text-[14px] text-ink placeholder:text-ink-muted/70 focus:border-emerald-brand"
                  />
                </div>
              </div>

              <div className="lg:col-span-4">
                <label htmlFor="catalog-region" className="block text-[12px] font-semibold uppercase tracking-[0.06em] text-forest mb-1.5">
                  {t({ en: 'Region', am: 'ክልል' })}
                </label>
                <select
                  id="catalog-region"
                  value={regionFilter}
                  onChange={(e) => updateRegion(e.target.value as RegionFilter)}
                  className="w-full px-3.5 py-2.5 rounded-sm border border-border-cool text-[14px] text-ink bg-white focus:border-emerald-brand"
                >
                  {REGION_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {t(opt.label)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="lg:col-span-3">
                <label htmlFor="catalog-process" className="block text-[12px] font-semibold uppercase tracking-[0.06em] text-forest mb-1.5">
                  {t({ en: 'Process', am: 'አዘገጃጀት' })}
                </label>
                <select
                  id="catalog-process"
                  value={processFilter}
                  onChange={(e) => updateProcess(e.target.value as ProcessFilter)}
                  className="w-full px-3.5 py-2.5 rounded-sm border border-border-cool text-[14px] text-ink bg-white focus:border-emerald-brand"
                >
                  {PROCESS_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {t(opt.label)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border-cool text-[13px] text-ink-muted">
              <p className="tabular-nums">
                {t({
                  en: `Showing ${filteredProfiles.length} of ${COFFEE_PROFILES.length} reference profiles`,
                  am: `ከ${COFFEE_PROFILES.length} መገለጫዎች ${filteredProfiles.length} እየታዩ ነው`,
                })}
              </p>
              {query || regionFilter !== 'all' || processFilter !== 'all' ? (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-emerald-brand font-semibold hover:text-forest transition-colors cursor-pointer"
                >
                  {t({ en: 'Reset filters', am: 'ማጣሪያዎችን አጽዳ' })}
                </button>
              ) : null}
            </div>
          </div>

          {/* Results Grid */}
          {filteredProfiles.length === 0 ? (
            <EmptyState
              title={t({ en: 'No matching profiles found', am: 'ተዛማጅ መገለጫ አልተገኘም' })}
              description={t({
                en: 'Try adjusting your search keywords, region, or process filter to view Ethiopian coffee reference profiles.',
                am: 'እባክዎ የፍለጋ ቃልዎን ወይም የክልል እና የአዘገጃጀት ማጣሪያዎችን ይቀይሩ።',
              })}
              action={
                <Button variant="secondary" size="sm" onClick={resetFilters}>
                  {t({ en: 'Clear all filters', am: 'ሁሉንም ማጣሪያዎች አጽዳ' })}
                </Button>
              }
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {filteredProfiles.map((profile) => (
                <article
                  key={profile.id}
                  className="bg-white border border-border-cool rounded-sm overflow-hidden flex flex-col justify-between h-full transition-colors hover:border-border-strong group"
                >
                  <div>
                    <div className="aspect-[4/3] w-full overflow-hidden border-b border-border-cool bg-surface-cool">
                      <SafeImage
                        src={profile.image}
                        alt={t(profile.imageAlt)}
                        className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                      />
                    </div>

                    <div className="p-6 pb-4 border-b border-border-cool space-y-2">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-ink-muted">
                        <span className="font-semibold text-emerald-brand">
                          {t(profile.regionName)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{t(profile.processLabel)}</span>
                      </div>
                      <h2 className="font-display text-[25px] leading-[1.2] font-medium text-forest">
                        {t(profile.title)}
                      </h2>
                    </div>

                    <div className="p-6 space-y-3">
                      <p className="text-[14px] leading-[1.65] text-ink-muted">
                        {t(profile.shortDescription)}
                      </p>
                      <p className="text-[12px] text-ink-muted">
                        <span className="font-semibold text-forest">
                          {t({ en: 'Typical notes:', am: 'የተለመደ ጣዕም፡' })}
                        </span>{' '}
                        {t(profile.typicalCupProfile)}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-0 flex items-center gap-3">
                    <ButtonLink
                      to={`/coffee/catalog/${profile.slug}`}
                      variant="primary"
                      size="sm"
                      className="flex-1"
                    >
                      <span>{t({ en: 'View Profile', am: 'ዝርዝር ይመልከቱ' })}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </ButtonLink>
                    <ButtonLink
                      to={`/request-sample?profile=${profile.slug}`}
                      variant="secondary"
                      size="sm"
                    >
                      {t({ en: 'Sample', am: 'ናሙና' })}
                    </ButtonLink>
                  </div>
                </article>
              ))}
            </div>
          )}

          <IllustrativeMediaNote className="pt-2" />
        </div>
      </Section>
    </>
  );
}
