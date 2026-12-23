import { useState } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MEDIA } from '../config/media';
import { SITE_CONFIG } from '../config/site';
import { useLanguage } from '../context/LanguageContext';
import {
  BUYER_JOURNEY_STAGES,
  EXPORT_SERVICES,
  FEATURED_COFFEES,
  LATEST_ARTICLES,
  ORIGIN_REGIONS,
  SUSTAINABILITY_PILLARS,
  TRUST_PRINCIPLES,
} from '../data/homepage';
import { Hero } from '../components/ui/Hero';
import { Section, SectionHeader } from '../components/ui/Section';
import { ButtonLink } from '../components/ui/Button';
import { SafeImage } from '../components/ui/SafeImage';
import { CoffeeCard } from '../components/cards/CoffeeCard';
import { ArticleCard } from '../components/cards/ArticleCard';
import { EthiopiaOriginMap } from '../components/layout/EthiopiaOriginMap';
import { PageMeta } from '../components/ui/PageMeta';

export function HomePage() {
  const { t } = useLanguage();
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const activeStage = BUYER_JOURNEY_STAGES[activeStageIndex];

  return (
    <>
      <PageMeta
        title={t(SITE_CONFIG.tagline)}
        description={t({
          en: 'Moges Yimer Beyene Coffee Exporter supplies traceable washed and sun-dried natural Ethiopian Arabica green coffee profiles for international specialty roasters and importers.',
          am: 'ሞገስ ይመር በየነ ቡና ላኪ ከኢትዮጵያ ከፍተኛ ቦታዎች የተመረጡ የታጠቡ እና የተፈጥሮ አረቢካ ቡናዎችን ለዓለም አቀፍ ገዢዎች ያቀርባል።',
        })}
      />
      {/* 1. Immersive Cinematic Hero */}
      <Hero
        image={MEDIA.heroHighlands}
        imageAlt={t({
          en: 'Misty southwestern Ethiopian highland coffee forest under native canopy at dawn',
          am: 'በኢትዮጵያ ከፍተኛ ቦታዎች ንጋት ላይ በደን ጥላ ስር ያለ የቡና እርሻ',
        })}
        eyebrow={t({
          en: 'Moges Yimer Beyene Coffee Exporter',
          am: 'ሞገስ ይመር በየነ ቡና ላኪ',
        })}
        title={t(SITE_CONFIG.tagline)}
        subtitle={t({
          en: 'Traceable washed and sun-dried natural Ethiopian Arabica coffees sourced from highland growing regions and prepared for international specialty roasters and importers.',
          am: 'ከኢትዮጵያ ከፍተኛ ቦታዎች የተመረጡ የታጠቡ እና የተፈጥሮ አረቢካ ቡናዎች፣ በጥንቃቄ ተዘጋጅተው ለዓለም አቀፍ ገዢዎች የሚቀርቡ።',
        })}
        actions={
          <>
            <ButtonLink to="/coffee/catalog" variant="emerald" size="lg">
              <span>{t({ en: 'Explore Our Coffee', am: 'ቡናዎቻችንን ይመልከቱ' })}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink to="/request-sample" variant="outlineDark" size="lg">
              {t({ en: 'Request a Sample', am: 'ናሙና ይጠይቁ' })}
            </ButtonLink>
          </>
        }
        aside={
          <div className="w-full max-w-[340px] bg-forest-soft/90 border border-white/20 rounded-sm p-3 space-y-3">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-sm">
              <SafeImage
                src={MEDIA.redCherries}
                alt={t({
                  en: 'Freshly picked ripe crimson Ethiopian Arabica coffee cherries',
                  am: 'በቅርጫት የተሰበሰቡ የበሰሉ ቀይ የቡና ፍሬዎች',
                })}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex items-center justify-between gap-3 px-1">
              <span className="text-[11px] font-semibold tracking-[0.08em] uppercase text-[#7CD4B0]">
                {t({ en: 'Ethiopian Arabica', am: 'የኢትዮጵያ አረቢካ' })}
              </span>
              <span className="text-[13px] font-am text-ink-on-dark">
                {SITE_CONFIG.brandAmharic}
              </span>
            </div>
          </div>
        }
        bottomSlot={
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-[13px] text-ink-on-dark">
              {t({
                en: 'Southwestern Ethiopia · Yirgacheffe · Guji · Sidama',
                am: 'ደቡብ ምዕራብ ኢትዮጵያ · ይርጋጨፌ · ጉጂ · ሲዳማ',
              })}
            </p>
            <a
              href="#introduction"
              className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.1em] uppercase text-ink-on-dark hover:text-white transition-colors"
            >
              <span>{t({ en: 'Scroll to explore', am: 'ወደ ታች ይውረዱ' })}</span>
              <ArrowDown className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        }
      />

      {/* 2. Brand Principles / Introduction Anchor */}
      <Section id="introduction" tone="white" bordered spacing="md">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {TRUST_PRINCIPLES.map((item, idx) => (
            <div
              key={item.id}
              className={`space-y-2 ${
                idx < TRUST_PRINCIPLES.length - 1
                  ? 'lg:border-r lg:border-border-cool lg:pr-6'
                  : ''
              }`}
            >
              <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-emerald-brand">
                {t(item.eyebrow)}
              </p>
              <h2 className="font-display text-[24px] leading-[1.2] font-medium text-forest">
                {t(item.title)}
              </h2>
              <p className="text-[14px] leading-[1.6] text-ink-muted">{t(item.description)}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 3. Company Introduction & Farm / Sourcing Story */}
      <Section id="farm-story" tone="cool" bordered spacing="lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-emerald-brand">
              {t({ en: 'Company & Sourcing Story', am: 'የኩባንያው እና የአቅርቦት ታሪክ' })}
            </p>
            <h2 className="font-display text-[32px] leading-[1.14] md:text-[42px] font-medium text-forest">
              {t({
                en: 'Dedicated to careful Ethiopian coffee sourcing and long-term trade.',
                am: 'ለጥራት ያለው የኢትዮጵያ ቡና አቅርቦት እና ዘላቂ የንግድ አጋርነት የተዘጋጀ።',
              })}
            </h2>
            <p className="font-am text-[15px] text-emerald-brand font-medium">
              {t({
                en: 'ሞገስ ይመር በየነ ቡና ላኪ — ከኢትዮጵያ ለዓለም ገበያ',
                am: 'ሞገስ ይመር በየነ ቡና ላኪ — ከኢትዮጵያ ለዓለም ገበያ',
              })}
            </p>
            <p className="text-[15px] md:text-[16px] leading-[1.7] text-ink-muted max-w-[60ch]">
              {t({
                en: 'Moges Yimer Beyene Coffee Exporter connects Ethiopia’s highland coffee heritage with international roasters seeking clarity, consistency, and honest origin communication. From selective cherry harvesting through dry-milling and export preparation, every stage is guided by careful lot separation.',
                am: 'ሞገስ ይመር በየነ ቡና ላኪ የኢትዮጵያን የከፍተኛ ቦታ ቡና ቅርስ ግልጽነት እና ወጥነት ከሚፈልጉ ዓለም አቀፍ ገዢዎች ጋር ያገናኛል። ከፍሬ መልቀም ጀምሮ እስከ ኤክስፖርት ዝግጅት ድረስ እያንዳንዱ ደረጃ በጥንቃቄ ይከናወናል።',
              })}
            </p>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 border-t border-border-cool">
              <div>
                <dt className="text-[11px] font-semibold tracking-[0.1em] uppercase text-ink-muted">
                  {t({ en: 'Primary Focus', am: 'ዋና ትኩረት' })}
                </dt>
                <dd className="text-[15px] font-semibold text-forest mt-1">
                  {t({ en: 'Green Arabica Coffee Export', am: 'አረንጓዴ አረቢካ ቡና ኤክስፖርት' })}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold tracking-[0.1em] uppercase text-ink-muted">
                  {t({ en: 'Preparation Styles', am: 'የአዘገጃጀት ዘዴዎች' })}
                </dt>
                <dd className="text-[15px] font-semibold text-forest mt-1">
                  {t({ en: 'Washed & Sun-Dried Natural', am: 'የታጠበ እና የተፈጥሮ' })}
                </dd>
              </div>
            </dl>

            <div className="pt-2">
              <Link
                to="/about/our-story"
                className="inline-flex items-center gap-2 text-[14px] font-semibold text-forest hover:text-emerald-brand border-b border-forest hover:border-emerald-brand pb-1 transition-colors"
              >
                <span>{t({ en: 'Read about our approach', am: 'ስለ አካሄዳችን ያንብቡ' })}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="border border-border-cool rounded-sm overflow-hidden bg-white">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <SafeImage
                  src={MEDIA.redCherries}
                  alt={t({
                    en: 'Hand-sorted ripe red Ethiopian Arabica coffee cherries',
                    am: 'በእጅ የተመረጡ የበሰሉ ቀይ የኢትዮጵያ ቡና ፍሬዎች',
                  })}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* 4. Featured Coffee Section */}
      <Section id="featured-coffee" tone="white" bordered spacing="lg">
        <SectionHeader
          eyebrow={t({ en: 'Regional Profiles', am: 'የአካባቢ መገለጫዎች' })}
          title={t({ en: 'Featured Coffee Offerings', am: 'ተለይተው የቀረቡ ቡናዎች' })}
          description={t({
            en: 'Representative Ethiopian Arabica styles prepared for specialty roasteries. Verified seasonal lot specifications and availability sheets are provided directly on inquiry.',
            am: 'ለልዩ ቡና ቆዪዎች የተዘጋጁ የኢትዮጵያ አረቢካ ቡና ዓይነቶች። ወቅታዊ ዝርዝር መረጃዎች በጥያቄ ይላካሉ።',
          })}
          action={
            <Link
              to="/coffee/catalog"
              className="inline-flex items-center gap-2 text-[14px] font-semibold text-forest hover:text-emerald-brand transition-colors"
            >
              <span>{t({ en: 'View Coffee Catalog', am: 'የቡና ዝርዝር ይመልከቱ' })}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          }
          className="pb-8 border-b border-border-cool"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10 items-stretch">
          {FEATURED_COFFEES.map((coffee) => (
            <CoffeeCard key={coffee.id} coffee={coffee} />
          ))}
        </div>
      </Section>

      {/* 5. Ethiopian Coffee Origins (Interactive Map) */}
      <Section id="origins" tone="forest" bordered spacing="lg">
        <SectionHeader
          tone="dark"
          eyebrow={t({ en: 'Coffee Origins', am: 'የቡና መገኛዎች' })}
          title={t({
            en: 'Ethiopia’s Distinct Highland Terroirs',
            am: 'የኢትዮጵያ ልዩ የከፍተኛ ቦታ የቡና አካባቢዎች',
          })}
          description={t({
            en: 'Explore four cornerstone growing regions to compare harvest windows, typical preparation methods, and classic cup characteristics.',
            am: 'የምርት ወቅቶችን፣ የአዘገጃጀት ዘዴዎችን እና የጣዕም መገለጫዎችን ለማወዳደር አራቱን ዋና መገኛዎች ይመልከቱ።',
          })}
          className="mb-10"
        />
        <EthiopiaOriginMap regions={ORIGIN_REGIONS} />
      </Section>

      {/* 6. International Buyer Journey (Origin-to-Port Interactive Workflow) */}
      <Section id="buyer-journey" tone="cool" bordered spacing="lg">
        <SectionHeader
          eyebrow={t({ en: 'International Buyer Journey', am: 'የዓለም አቀፍ ገዢ ጉዞ' })}
          title={t({
            en: 'From Highland Harvest to Export Dispatch',
            am: 'ከከፍተኛ ቦታ መኸር እስከ ኤክስፖርት ጭነት',
          })}
          description={t({
            en: 'Follow the five structured stages that connect Ethiopian coffee cultivation with reliable international shipment planning.',
            am: 'የኢትዮጵያ ቡና ልማትን ከአስተማማኝ ዓለም አቀፍ ጭነት ጋር የሚያገናኙ አምስት ደረጃዎች።',
          })}
          className="mb-10"
        />

        <div
          role="tablist"
          aria-label={t({ en: 'Coffee export journey stages', am: 'የቡና ኤክስፖርት ደረጃዎች' })}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-6"
        >
          {BUYER_JOURNEY_STAGES.map((stage, index) => {
            const isSelected = index === activeStageIndex;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="buyer-journey-panel"
                onClick={() => setActiveStageIndex(index)}
                className={`text-left p-4 rounded-sm border transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-forest border-forest text-white'
                    : 'bg-white border-border-cool text-ink hover:border-emerald-brand'
                }`}
              >
                <span
                  className={`block text-[11px] font-semibold tracking-[0.1em] uppercase tabular-nums ${
                    isSelected ? 'text-[#7CD4B0]' : 'text-emerald-brand'
                  }`}
                >
                  {t({ en: 'Stage', am: 'ደረጃ' })} {stage.stepNumber}
                </span>
                <span className="block text-[15px] font-semibold mt-1">{t(stage.label)}</span>
              </button>
            );
          })}
        </div>

        <div
          id="buyer-journey-panel"
          role="tabpanel"
          className="bg-white border border-border-cool rounded-sm p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
        >
          <div className="lg:col-span-5">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-sm border border-border-cool bg-surface-cool">
              <SafeImage
                src={activeStage.image}
                alt={t(activeStage.imageAlt)}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-7 space-y-4">
            <p className="text-[12px] font-semibold tracking-[0.1em] uppercase text-emerald-brand">
              {t(activeStage.eyebrow)}
            </p>
            <h3 className="font-display text-[30px] leading-[1.16] md:text-[36px] font-medium text-forest">
              {t(activeStage.title)}
            </h3>
            <p className="text-[15px] md:text-[16px] leading-[1.7] text-ink-muted max-w-[60ch]">
              {t(activeStage.description)}
            </p>
            <div className="pt-3 flex flex-wrap gap-3">
              <ButtonLink to="/coffee/quality-processing" variant="secondary" size="md">
                {t({ en: 'Learn about processing', am: 'ስለ አዘገጃጀት ይወቁ' })}
              </ButtonLink>
              <ButtonLink to="/request-sample" variant="ghost" size="md">
                <span>{t({ en: 'Request evaluation sample', am: 'የግምገማ ናሙና ይጠይቁ' })}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>
        </div>
      </Section>

      {/* 7. Quality & Processing */}
      <Section id="quality" tone="white" bordered spacing="lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="border border-border-cool rounded-sm overflow-hidden bg-surface-cool">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <SafeImage
                  src={MEDIA.cuppingLab}
                  alt={t({
                    en: 'Specialty coffee cupping table with ceramic bowls and green coffee sample trays',
                    am: 'የቡና ጣዕም ምርመራ ጠረጴዛ እና የናሙና ሳህኖች',
                  })}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-emerald-brand">
              {t({ en: 'Quality & Processing', am: 'ጥራት እና አዘገጃጀት' })}
            </p>
            <h2 className="font-display text-[32px] leading-[1.14] md:text-[42px] font-medium text-forest">
              {t({
                en: 'Disciplined sorting, drying, and sensory evaluation.',
                am: 'ጥንቃቄ የተሞላበት መለየት፣ ማድረቅ እና የጣዕም ምርመራ።',
              })}
            </h2>
            <p className="text-[15px] md:text-[16px] leading-[1.7] text-ink-muted max-w-[60ch]">
              {t({
                en: 'Consistency in Ethiopian green coffee starts long before export bagging. Careful cherry selection, even raised-bed drying, clean hulling and grading, and pre-shipment cupping review help buyers evaluate lots with confidence.',
                am: 'የኢትዮጵያ አረንጓዴ ቡና ወጥነት ከማሸግ በፊት ይጀምራል። ፍሬ መምረጥ፣ በአልጋ ላይ ማድረቅ እና ከመላክ በፊት የጣዕም ምርመራ ገዢዎች በእምነት እንዲወስኑ ያግዛል።',
              })}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 border-t border-border-cool">
              <div>
                <h3 className="text-[14px] font-semibold text-forest">
                  {t({ en: 'Physical Inspection', am: 'አካላዊ ምርመራ' })}
                </h3>
                <p className="text-[13px] leading-[1.6] text-ink-muted mt-1">
                  {t({
                    en: 'Uniform bean sizing, defect sorting, and stable moisture balance prior to packing.',
                    am: 'ወጥ የፍሬ መጠን፣ እንከን መለየት እና ከማሸግ በፊት የእርጥበት መጠን ፍተሻ።',
                  })}
                </p>
              </div>
              <div>
                <h3 className="text-[14px] font-semibold text-forest">
                  {t({ en: 'Pre-Shipment Cupping', am: 'ከመላክ በፊት የጣዕም ምርመራ' })}
                </h3>
                <p className="text-[13px] leading-[1.6] text-ink-muted mt-1">
                  {t({
                    en: 'Sample dispatch enables your roasting team to confirm cup clarity before shipment.',
                    am: 'የናሙና መላክ የቡና ቆዪ ቡድንዎ ከመጫኑ በፊት ጥራቱን እንዲያረጋግጥ ያስችላል።',
                  })}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* 8. Export Services */}
      <Section id="services" tone="cool" bordered spacing="lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-8">
            <SectionHeader
              eyebrow={t({ en: 'Export Services', am: 'የኤክስፖርት አገልግሎቶች' })}
              title={t({
                en: 'Structured B2B Export Coordination',
                am: 'የተደራጀ የቢ2ቢ ኤክስፖርት ቅንጅት',
              })}
              description={t({
                en: 'Clear documentation, protective packing, and practical logistics support tailored for international coffee buyers.',
                am: 'ለዓለም አቀፍ የቡና ገዢዎች የተዘጋጀ ግልጽ ሰነድ፣ አስተማማኝ ማሸጊያ እና የጭነት ድጋፍ።',
              })}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {EXPORT_SERVICES.map((service) => (
                <div
                  key={service.id}
                  className="bg-white border border-border-cool rounded-sm p-6 space-y-2"
                >
                  <p className="text-[12px] font-semibold text-emerald-brand tabular-nums">
                    {service.number}.
                  </p>
                  <h3 className="font-display text-[23px] leading-[1.2] font-medium text-forest">
                    {t(service.title)}
                  </h3>
                  <p className="text-[14px] leading-[1.6] text-ink-muted">
                    {t(service.description)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="border border-border-cool rounded-sm overflow-hidden bg-white">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <SafeImage
                  src={MEDIA.juteWarehouse}
                  alt={t({
                    en: 'Stacked burlap jute green coffee export sacks inside a clean ventilated warehouse',
                    am: 'በንጹህ መጋዘን ውስጥ የተደረደሩ የኤክስፖርት ቡና ጆንያዎች',
                  })}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* 9. Sustainability */}
      <Section id="sustainability" tone="forest" bordered spacing="md">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-4 space-y-3">
            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#7CD4B0]">
              {t({ en: 'Sustainability', am: 'ዘላቂነት' })}
            </p>
            <h2 className="font-display text-[32px] leading-[1.15] font-medium text-white">
              {t({ en: 'Stewardship of Land & Growers', am: 'የመሬት እና የአርሶ አደር እንክብካቤ' })}
            </h2>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {SUSTAINABILITY_PILLARS.map((pillar) => (
              <div key={pillar.id} className="border-t border-white/20 pt-4 space-y-2">
                <p className="text-[11px] font-semibold text-[#7CD4B0] tabular-nums">
                  {pillar.number}.
                </p>
                <h3 className="font-display text-[23px] leading-[1.2] font-medium text-white">
                  {t(pillar.title)}
                </h3>
                <p className="text-[14px] leading-[1.65] text-ink-on-dark">
                  {t(pillar.description)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* 10. Sample & Quotation Calls to Action */}
      <Section id="buyer-cta" tone="white" bordered spacing="lg">
        <SectionHeader
          eyebrow={t({ en: 'Start a Conversation', am: 'ግንኙነት ይጀምሩ' })}
          title={t({
            en: 'Sample Evaluation & Export Quotations',
            am: 'የናሙና ግምገማ እና የኤክስፖርት ዋጋ ጥያቄ',
          })}
          className="mb-10"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-surface-cool border border-border-cool rounded-sm p-8 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-emerald-brand">
                {t({ en: 'For Roasters & Cupping Labs', am: 'ለቡና ቆዪዎች እና ላቦራቶሪዎች' })}
              </p>
              <h3 className="font-display text-[30px] leading-[1.16] font-medium text-forest">
                {t({ en: 'Request Green Coffee Samples', am: 'አረንጓዴ ቡና ናሙና ይጠይቁ' })}
              </h3>
              <p className="text-[15px] leading-[1.65] text-ink-muted">
                {t({
                  en: 'Evaluate washed and natural Ethiopian coffee profiles in your own cupping lab before finalizing commercial commitments.',
                  am: 'ውል ከመፈጸምዎ በፊት የታጠቡና የተፈጥሮ የኢትዮጵያ ቡናዎችን በራስዎ ላቦራቶሪ ይፈትሹ።',
                })}
              </p>
            </div>
            <div>
              <ButtonLink to="/request-sample" variant="primary" size="md">
                {t({ en: 'Request a Sample', am: 'ናሙና ይጠይቁ' })}
              </ButtonLink>
            </div>
          </div>

          <div className="bg-surface-cool border border-border-cool rounded-sm p-8 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-emerald-brand">
                {t({ en: 'Commercial Import Planning', am: 'የንግድ ጭነት እቅድ' })}
              </p>
              <h3 className="font-display text-[30px] leading-[1.16] font-medium text-forest">
                {t({ en: 'Request an Export Quotation', am: 'የኤክስፖርት ዋጋ ይጠይቁ' })}
              </h3>
              <p className="text-[15px] leading-[1.65] text-ink-muted">
                {t({
                  en: 'Share your target region, processing preference, volume, and preferred shipping terms to prepare a tailored quotation.',
                  am: 'የሚፈልጉትን መገኛ፣ አዘገጃጀት፣ መጠን እና የጭነት ውል በመግለጽ የዋጋ ዝርዝር ይጠይቁ።',
                })}
              </p>
            </div>
            <div>
              <ButtonLink to="/request-quote" variant="emerald" size="md">
                {t({ en: 'Request a Quote', am: 'ዋጋ ይጠይቁ' })}
              </ButtonLink>
            </div>
          </div>
        </div>
      </Section>

      {/* 11. Latest Articles */}
      <Section id="journal" tone="cool" bordered spacing="lg">
        <SectionHeader
          eyebrow={t({ en: 'Journal & Guides', am: 'መጽሔት እና መመሪያዎች' })}
          title={t({ en: 'Latest Field Notes & Export Guides', am: 'የመጨረሻ መመሪያዎች እና ማስታወሻዎች' })}
          action={
            <Link
              to="/resources/journal"
              className="inline-flex items-center gap-2 text-[14px] font-semibold text-forest hover:text-emerald-brand transition-colors"
            >
              <span>{t({ en: 'View Journal', am: 'መጽሔቱን ይመልከቱ' })}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          }
          className="pb-8 border-b border-border-cool"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10 items-stretch">
          {LATEST_ARTICLES.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </Section>

      {/* 12. Direct Export Desk CTA */}
      <Section id="contact-cta" tone="forest" bordered spacing="lg">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#7CD4B0]">
              {t({ en: 'Export Desk', am: 'የኤክስፖርት ክፍል' })}
            </p>
            <h2 className="font-display text-[32px] leading-[1.14] md:text-[42px] font-medium text-white">
              {t({
                en: 'Preparing your next Ethiopian coffee sourcing program?',
                am: 'ቀጣዩን የኢትዮጵያ ቡና ግዥ እቅድዎን እያዘጋጁ ነው?',
              })}
            </h2>
            <p className="text-[15px] md:text-[16px] leading-[1.65] text-ink-on-dark">
              {t({
                en: 'Connect with Moges Yimer Beyene Coffee Exporter to discuss washed and natural offerings, sample evaluation, and shipment planning.',
                am: 'ስለ የታጠቡ እና የተፈጥሮ ቡናዎች፣ የናሙና ግምገማ እና የጭነት እቅድ ከሞገስ ይመር በየነ ቡና ላኪ ጋር ይነጋገሩ።',
              })}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <ButtonLink to="/request-quote" variant="emerald" size="lg">
              {t({ en: 'Request a Quote', am: 'ዋጋ ይጠይቁ' })}
            </ButtonLink>
            <ButtonLink to="/contact" variant="outlineDark" size="lg">
              {t({ en: 'Contact Us', am: 'ያግኙን' })}
            </ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
