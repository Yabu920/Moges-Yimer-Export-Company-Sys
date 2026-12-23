import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { COFFEE_PROFILES } from '../../data/coffeeProfiles';
import { Section, SectionHeader } from '../../components/ui/Section';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { ButtonLink } from '../../components/ui/Button';
import { SafeImage } from '../../components/ui/SafeImage';
import { EmptyState } from '../../components/ui/FeedbackStates';
import { IllustrativeMediaNote } from '../../components/ui/IllustrativeMediaNote';
import { PageMeta } from '../../components/ui/PageMeta';

export function CoffeeDetailPage() {
  const { slug } = useParams();
  const { t } = useLanguage();

  const profile = COFFEE_PROFILES.find((item) => item.slug === slug);

  if (!profile) {
    return (
      <Section tone="cool" spacing="lg" className="pt-32 md:pt-40 min-h-[70vh]">
        <PageMeta
          title={t({ en: 'Coffee Profile Not Found', am: 'የቡና መገለጫ አልተገኘም' })}
          description={t({
            en: 'The requested Ethiopian coffee reference profile could not be found.',
            am: 'የጠየቁት የቡና መገለጫ አልተገኘም።',
          })}
        />
        <EmptyState
          title={t({ en: 'Coffee profile not found', am: 'የቡና መገለጫ አልተገኘም' })}
          description={t({
            en: 'The requested profile slug does not match a published regional reference profile.',
            am: 'የጠየቁት መገለጫ በዝርዝራችን ውስጥ አልተገኘም።',
          })}
          action={
            <ButtonLink to="/coffee/catalog" variant="primary" size="sm">
              {t({ en: 'Browse Coffee Catalog', am: 'የቡና ዝርዝር ይመልከቱ' })}
            </ButtonLink>
          }
        />
      </Section>
    );
  }

  const relatedProfiles = COFFEE_PROFILES.filter((item) => item.slug !== profile.slug).slice(0, 3);

  const specs = [
    { label: { en: 'Origin Region', am: 'የመገኛ ክልል' }, value: t(profile.regionName) },
    { label: { en: 'Processing Method', am: 'የአዘገጃጀት ዘዴ' }, value: t(profile.processLabel) },
    { label: { en: 'Botanical Variety', am: 'የቡና ዝርያ' }, value: t(profile.varietyNotes) },
    { label: { en: 'Elevation Context', am: 'የከፍታ አካባቢ' }, value: t(profile.altitudeContext) },
    { label: { en: 'Typical Harvest', am: 'የተለመደ መኸር' }, value: t(profile.harvestWindow) },
    { label: { en: 'Roast Suitability', am: 'የቆይታ ተስማሚነት' }, value: t(profile.roastSuitability) },
    {
      label: { en: 'Record Type', am: 'የመረጃ ዓይነት' },
      value: t({ en: 'Regional Reference Profile (not live stock)', am: 'የክልል መገለጫ (ወቅታዊ ክምችት አይደለም)' }),
    },
  ];

  return (
    <>
      <PageMeta title={t(profile.title)} description={t(profile.shortDescription)} />

      <Section tone="white" bordered spacing="md" className="pt-28 md:pt-32">
        <div className="space-y-8">
          <Breadcrumbs
            items={[
              { label: t({ en: 'Home', am: 'መነሻ' }), to: '/' },
              { label: t({ en: 'Our Coffee', am: 'ቡናዎቻችን' }), to: '/coffee/catalog' },
              { label: t(profile.shortTitle) },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-6 space-y-3">
              <div className="border border-border-cool rounded-sm overflow-hidden bg-surface-cool">
                <SafeImage
                  src={profile.image}
                  alt={t(profile.imageAlt)}
                  loading="eager"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
              <IllustrativeMediaNote />
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] font-semibold uppercase tracking-[0.08em] text-emerald-brand">
                <span>{t(profile.regionName)}</span>
                <span aria-hidden="true" className="text-ink-muted">·</span>
                <span className="text-gold-ink">{t(profile.processLabel)}</span>
              </div>

              <h1 className="font-display text-[36px] md:text-[46px] leading-[1.1] font-medium text-forest">
                {t(profile.title)}
              </h1>

              <p className="text-[15px] md:text-[16px] leading-[1.7] text-ink-muted">
                {t(profile.fullDescription)}
              </p>

              <div className="bg-surface-cool border border-border-cool rounded-sm p-5 space-y-1.5">
                <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-gold-ink">
                  {t({ en: 'Typical Cup Character', am: 'የተለመደ የጣዕም መገለጫ' })}
                </p>
                <p className="text-[15px] font-medium text-forest">
                  {t(profile.typicalCupProfile)}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <ButtonLink
                  to={`/request-sample?profile=${profile.slug}`}
                  variant="emerald"
                  size="lg"
                >
                  {t({ en: 'Request Sample', am: 'ናሙና ይጠይቁ' })}
                </ButtonLink>
                <ButtonLink
                  to={`/request-quote?profile=${profile.slug}`}
                  variant="primary"
                  size="lg"
                >
                  {t({ en: 'Request Quote', am: 'ዋጋ ይጠይቁ' })}
                </ButtonLink>
              </div>

              <Link
                to="/coffee/catalog"
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink-muted hover:text-forest transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t({ en: 'Back to Coffee Catalog', am: 'ወደ ቡና ዝርዝር ተመለስ' })}</span>
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {/* Specifications Table & Preparation */}
      <Section tone="cool" bordered spacing="lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-display text-[30px] leading-[1.2] font-medium text-forest">
              {t({ en: 'Profile Specifications', am: 'የመገለጫ ዝርዝሮች' })}
            </h2>
            <div className="bg-white border border-border-cool rounded-sm divide-y divide-border-cool">
              {specs.map((spec) => (
                <div
                  key={spec.label.en}
                  className="px-5 py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4"
                >
                  <dt className="sm:col-span-4 text-[13px] font-semibold text-forest">
                    {t(spec.label)}
                  </dt>
                  <dd className="sm:col-span-8 text-[14px] text-ink-muted">{spec.value}</dd>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-border-cool rounded-sm p-6 space-y-2.5">
              <h3 className="font-display text-[24px] font-medium text-forest">
                {t({ en: 'Preparation Notes', am: 'የአዘገጃጀት ማስታወሻ' })}
              </h3>
              <p className="text-[14px] leading-[1.68] text-ink-muted">
                {t(profile.preparationNotes)}
              </p>
            </div>
            <div className="bg-white border border-border-cool rounded-sm p-6 space-y-2.5">
              <h3 className="font-display text-[24px] font-medium text-forest">
                {t({ en: 'Export Packaging Guidance', am: 'የኤክስፖርት ማሸጊያ መመሪያ' })}
              </h3>
              <p className="text-[14px] leading-[1.68] text-ink-muted">
                {t(profile.packagingGuidance)}
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Related Profiles */}
      <Section tone="white" spacing="lg">
        <SectionHeader
          eyebrow={t({ en: 'Explore Further', am: 'ተጨማሪ ይመልከቱ' })}
          title={t({ en: 'Related Ethiopian Coffee Profiles', am: 'ተዛማጅ የቡና መገለጫዎች' })}
          className="mb-8"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {relatedProfiles.map((item) => (
            <Link
              key={item.id}
              to={`/coffee/catalog/${item.slug}`}
              className="border border-border-cool rounded-sm p-6 bg-surface-cool hover:border-emerald-brand transition-colors flex flex-col justify-between gap-4"
            >
              <div className="space-y-1.5">
                <p className="text-[12px] text-emerald-brand font-semibold">
                  {t(item.regionName)} · {t(item.processLabel)}
                </p>
                <h3 className="font-display text-[23px] leading-[1.2] font-medium text-forest">
                  {t(item.title)}
                </h3>
                <p className="text-[13px] leading-[1.6] text-ink-muted">
                  {t(item.typicalCupProfile)}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-forest">
                <span>{t({ en: 'Inspect profile', am: 'ዝርዝር ይመልከቱ' })}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
