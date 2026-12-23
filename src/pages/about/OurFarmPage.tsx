import { ArrowRight } from 'lucide-react';
import { MEDIA } from '../../config/media';
import { useLanguage } from '../../context/LanguageContext';
import { Hero } from '../../components/ui/Hero';
import { Section, SectionHeader } from '../../components/ui/Section';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { ButtonLink } from '../../components/ui/Button';
import { SafeImage } from '../../components/ui/SafeImage';
import { IllustrativeMediaNote } from '../../components/ui/IllustrativeMediaNote';
import { PageMeta } from '../../components/ui/PageMeta';

export function OurFarmPage() {
  const { t } = useLanguage();

  const stages = [
    {
      num: '01',
      title: { en: 'Shade Canopy & Highland Soil', am: 'የደን ጥላ እና የከፍተኛ ቦታ አፈር' },
      text: {
        en: 'Native trees temper daytime warmth and shield young coffee trees from direct sun, supporting steady flowering and deeper soil moisture retention across the highlands.',
        am: 'ተፈጥሯዊ ዛፎች የቀኑን ሙቀት በመቀነስ እና የአፈር እርጥበትን በመጠበቅ ለቡና ተክሎች ምቹ አካባቢ ይፈጥራሉ።',
      },
    },
    {
      num: '02',
      title: { en: 'Seasonal Maintenance & Pruning', am: 'ወቅታዊ እንክብካቤ እና መግረዝ' },
      text: {
        en: 'Balanced tree spacing, organic mulch from fallen foliage, and thoughtful pruning encourage healthy branch growth and even cherry development.',
        am: 'ትክክለኛ የዛፍ ርቀት እና መደበኛ መግረዝ ጤናማ ቅርንጫፎችን እና እኩል የፍሬ እድገትን ያበረታታል።',
      },
    },
    {
      num: '03',
      title: { en: 'Selective Ripe-Cherry Harvesting', am: 'የበሰሉ ቀይ ፍሬዎችን መርጦ መልቀም' },
      text: {
        en: 'Because Arabica cherries ripen unevenly along the same branch, pickers return in multiple passes during harvest to gather crimson ripe fruit while leaving green cherries to mature.',
        am: 'የቡና ፍሬዎች በአንድ ቅርንጫፍ ላይ እኩል ስለማይበስሉ፣ ሰራተኞች የበሰሉ ቀይ ፍሬዎችን ብቻ በተደጋጋሚ ዙር ይለቅማሉ።',
      },
    },
    {
      num: '04',
      title: { en: 'Careful Reception & Sorting', am: 'ጥንቃቄ የተሞላበት መቀበል እና መለየት' },
      text: {
        en: 'Freshly harvested cherries are sorted visually to separate underripe or damaged fruit before entering washed fermentation channels or raised natural drying tables.',
        am: 'የተለቀሙ ፍሬዎች ከማጠብ ወይም ከማድረቅ በፊት ያልበሰሉ እና የተጎዱት እንዲወገዱ በጥንቃቄ ይለያሉ።',
      },
    },
  ];

  return (
    <>
      <PageMeta
        title={t({ en: 'Our Farm & Growing Environments', am: 'እርሻችን እና የአብቃይ አካባቢዎች' })}
        description={t({
          en: 'Overview of Ethiopian highland growing environments, cultivation practices, selective harvesting, and responsible sourcing.',
          am: 'የኢትዮጵያ ከፍተኛ ቦታዎች የቡና ልማት፣ አሰባሰብ እና ኃላፊነት ያለው አቅርቦት መረጃ።',
        })}
      />

      <Hero
        variant="compact"
        image={MEDIA.redCherries}
        imageAlt={t({
          en: 'Illustrative photograph of freshly picked ripe crimson Ethiopian coffee cherries',
          am: 'በቅርጫት የተሰበሰቡ ቀይ የቡና ፍሬዎች (ምሳሌያዊ ፎቶ)',
        })}
        eyebrow={t({ en: 'About Us', am: 'ስለ እኛ' })}
        title={t({ en: 'Cultivation & Highland Growing Environments', am: 'የቡና ልማት እና የከፍተኛ ቦታ አካባቢዎች' })}
        subtitle={t({
          en: 'An honest overview of Ethiopian shade-grown coffee cultivation, seasonal cherry harvesting, and responsible sourcing principles.',
          am: 'የኢትዮጵያ የደን ጥላ ቡና ልማት፣ ወቅታዊ የፍሬ አሰባሰብ እና ኃላፊነት ያለው አቅርቦት መግለጫ።',
        })}
      />

      <Section tone="white" bordered spacing="md">
        <div className="space-y-8">
          <Breadcrumbs
            items={[
              { label: t({ en: 'Home', am: 'መነሻ' }), to: '/' },
              { label: t({ en: 'About Us', am: 'ስለ እኛ' }) },
              { label: t({ en: 'Our Farm', am: 'እርሻችን' }) },
            ]}
          />

          <div className="bg-surface-cool border border-border-cool rounded-sm p-6 text-[13px] leading-[1.6] text-ink-muted">
            <strong className="text-forest">
              {t({ en: 'Transparency Note:', am: 'የግልጽነት ማሳሰቢያ፡' })}
            </strong>{' '}
            {t({
              en: 'Specific farm district names, acreage, elevation measurements, and verified on-site photography will be published here after direct owner verification. The overview and images below illustrate standard Ethiopian highland coffee cultivation.',
              am: 'ትክክለኛ የእርሻ አካባቢ ስሞች፣ ስፋት እና የተረጋገጡ ፎቶዎች በባለቤቱ ማረጋገጫ በኋላ ይታተማሉ። ከታች ያሉት መረጃዎችና ምስሎች መደበኛ የኢትዮጵያ ቡና ልማትን የሚያሳዩ ናቸው።',
            })}
          </div>
        </div>
      </Section>

      {/* Growing Environment Split */}
      <Section tone="cool" bordered spacing="lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-emerald-brand">
              {t({ en: 'Growing Environment', am: 'የእድገት አካባቢ' })}
            </p>
            <h2 className="font-display text-[32px] md:text-[40px] leading-[1.15] font-medium text-forest">
              {t({
                en: 'Cool mountain nights, volcanic soils, and native shade.',
                am: 'ቀዝቃዛ የተራራ ምሽቶች፣ ለም አፈር እና ተፈጥሯዊ የደን ጥላ።',
              })}
            </h2>
            <p className="text-[15px] leading-[1.7] text-ink-muted">
              {t({
                en: 'Across Ethiopia’s primary coffee belts, cool highland temperatures slow down cherry maturation so sugars and organic acids develop evenly. Traditional agroforestry intercrops coffee beneath indigenous shade trees, preserving biodiversity while supporting resilient small plots.',
                am: 'በኢትዮጵያ ዋና የቡና ክልሎች ቀዝቃዛው የከፍተኛ ቦታ አየር ፍሬዎች በዝግታ እንዲበስሉ በማድረግ ጣፋጭነትን ያዳብራል።',
              })}
            </p>
          </div>
          <div className="lg:col-span-6 space-y-3">
            <div className="border border-border-cool rounded-sm overflow-hidden bg-white">
              <SafeImage
                src={MEDIA.heroHighlands}
                alt={t({
                  en: 'Illustrative photograph of misty green Ethiopian highland coffee slopes',
                  am: 'በጭጋግ የተሸፈነ የኢትዮጵያ የቡና ደን (ምሳሌያዊ ፎቶ)',
                })}
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
            <IllustrativeMediaNote />
          </div>
        </div>
      </Section>

      {/* Cultivation & Harvest Cycle */}
      <Section tone="white" bordered spacing="lg">
        <SectionHeader
          eyebrow={t({ en: 'Annual Cycle', am: 'ዓመታዊ ዑደት' })}
          title={t({ en: 'From Canopy Care to Cherry Reception', am: 'ከእንክብካቤ እስከ ፍሬ መቀበል' })}
          className="mb-10"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {stages.map((stage) => (
            <div key={stage.num} className="bg-surface-cool border border-border-cool rounded-sm p-7 space-y-2.5">
              <p className="text-[12px] font-semibold text-emerald-brand tabular-nums">{stage.num}.</p>
              <h3 className="font-display text-[26px] leading-[1.2] font-medium text-forest">
                {t(stage.title)}
              </h3>
              <p className="text-[14px] leading-[1.68] text-ink-muted">{t(stage.text)}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Responsible Sourcing CTA */}
      <Section tone="forest" spacing="lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-gold-accent">
              {t({ en: 'Next Step', am: 'ቀጣይ እርምጃ' })}
            </p>
            <h2 className="font-display text-[32px] md:text-[40px] leading-[1.15] font-medium text-white">
              {t({
                en: 'See how our cultivation principles connect with quality and sustainability.',
                am: 'የልማት መርሆቻችን ከጥራት እና ዘላቂነት ጋር እንዴት እንደሚገናኙ ይመልከቱ።',
              })}
            </h2>
          </div>
          <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
            <ButtonLink to="/about/sustainability" variant="emerald" size="md">
              <span>{t({ en: 'Sustainability', am: 'ዘላቂነት' })}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink to="/coffee/quality-processing" variant="outlineDark" size="md">
              {t({ en: 'Quality & Processing', am: 'ጥራት እና አዘገጃጀት' })}
            </ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
