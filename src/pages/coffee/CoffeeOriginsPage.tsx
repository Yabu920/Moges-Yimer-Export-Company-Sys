import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MEDIA } from '../../config/media';
import { ORIGIN_REGIONS } from '../../data/homepage';
import { COFFEE_PROFILES } from '../../data/coffeeProfiles';
import { useLanguage } from '../../context/LanguageContext';
import { Hero } from '../../components/ui/Hero';
import { Section, SectionHeader } from '../../components/ui/Section';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { EthiopiaOriginMap } from '../../components/layout/EthiopiaOriginMap';
import { PageMeta } from '../../components/ui/PageMeta';

export function CoffeeOriginsPage() {
  const { t } = useLanguage();

  return (
    <>
      <PageMeta
        title={t({ en: 'Ethiopian Coffee Origins', am: 'የኢትዮጵያ የቡና መገኛዎች' })}
        description={t({
          en: 'Explore Southwestern Ethiopia, Yirgacheffe, Guji, and Sidama coffee-growing regions and associated reference profiles.',
          am: 'ደቡብ ምዕራብ ኢትዮጵያ፣ ይርጋጨፌ፣ ጉጂ እና ሲዳማ የቡና መገኛ አካባቢዎችን ያስሱ።',
        })}
      />

      <Hero
        variant="compact"
        image={MEDIA.heroHighlands}
        imageAlt={t({
          en: 'Illustrative photograph of forested Ethiopian coffee highlands',
          am: 'የኢትዮጵያ ከፍተኛ ቦታዎች የቡና ደን (ምሳሌያዊ ፎቶ)',
        })}
        eyebrow={t({ en: 'Our Coffee', am: 'ቡናዎቻችን' })}
        title={t({ en: 'Coffee Origins of Ethiopia', am: 'የኢትዮጵያ የቡና መገኛ አካባቢዎች' })}
        subtitle={t({
          en: 'Regional microclimates, forest canopies, and traditional processing methods across four cornerstone Ethiopian terroirs.',
          am: 'በአራት ዋና ዋና የኢትዮጵያ የቡና ክልሎች ያሉ የአየር ንብረቶች እና የአዘገጃጀት ባህሎች።',
        })}
      />

      <Section tone="white" bordered spacing="sm">
        <Breadcrumbs
          items={[
            { label: t({ en: 'Home', am: 'መነሻ' }), to: '/' },
            { label: t({ en: 'Our Coffee', am: 'ቡናዎቻችን' }) },
            { label: t({ en: 'Coffee Origins', am: 'የቡና መገኛዎች' }) },
          ]}
        />
      </Section>

      {/* Interactive Map Band */}
      <Section tone="forest" bordered spacing="lg">
        <SectionHeader
          tone="dark"
          eyebrow={t({ en: 'Interactive Orientation Map', am: 'በይነተገናኝ ካርታ' })}
          title={t({ en: 'Compare Highland Coffee Regions', am: 'የከፍተኛ ቦታ ክልሎችን ያወዳድሩ' })}
          description={t({
            en: 'Select any marker or tab to inspect harvest windows, preparation styles, and classic cup profiles.',
            am: 'የምርት ወቅቶችን፣ አዘገጃጀቶችን እና የጣዕም መገለጫዎችን ለማየት ማንኛውንም ክልል ይምረጡ።',
          })}
          className="mb-10"
        />
        <EthiopiaOriginMap regions={ORIGIN_REGIONS} />
      </Section>

      {/* Regional Breakdown Cards + Associated Profiles */}
      <Section tone="cool" spacing="lg">
        <SectionHeader
          eyebrow={t({ en: 'Regional Profiles', am: 'የክልል መገለጫዎች' })}
          title={t({ en: 'Origins & Associated Coffee References', am: 'መገኛዎች እና ተዛማጅ ቡናዎች' })}
          className="mb-10"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ORIGIN_REGIONS.map((region) => {
            const matchingProfiles = COFFEE_PROFILES.filter((p) => p.regionId === region.id);
            return (
              <div
                key={region.id}
                className="bg-white border border-border-cool rounded-sm p-8 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold tracking-[0.1em] uppercase text-gold-ink">
                      {region.elevationRange}
                    </span>
                    <span className="text-[12px] text-ink-muted">{t(region.harvestWindow)}</span>
                  </div>
                  <h3 className="font-display text-[30px] leading-[1.15] font-medium text-forest">
                    {t(region.name)}
                  </h3>
                  <p className="text-[14px] leading-[1.7] text-ink-muted">
                    {t(region.description)}
                  </p>
                  <p className="text-[13px] text-ink-muted">
                    <strong className="text-forest">
                      {t({ en: 'Cup Character:', am: 'የጣዕም መገለጫ፡' })}
                    </strong>{' '}
                    {t(region.sensoryProfile)}
                  </p>

                  {matchingProfiles.length > 0 ? (
                    <div className="pt-4 border-t border-border-cool space-y-2">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-muted">
                        {t({ en: 'Associated Reference Profiles', am: 'ተዛማጅ መገለጫዎች' })}
                      </p>
                      <div className="flex flex-col gap-1.5">
                        {matchingProfiles.map((profile) => (
                          <Link
                            key={profile.id}
                            to={`/coffee/catalog/${profile.slug}`}
                            className="inline-flex items-center justify-between text-[14px] font-medium text-forest hover:text-emerald-brand transition-colors"
                          >
                            <span>{t(profile.title)}</span>
                            <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>

                <div>
                  <Link
                    to={`/coffee/catalog?region=${region.id}`}
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-emerald-brand hover:text-forest transition-colors"
                  >
                    <span>
                      {t({ en: `Filter catalog by ${region.shortLabel.en}`, am: 'በዚህ ክልል ካታሎጉን አጣራ' })}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </Section>
    </>
  );
}
