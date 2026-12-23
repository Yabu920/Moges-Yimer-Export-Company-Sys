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

export function SustainabilityPage() {
  const { t } = useLanguage();

  const commitments = [
    {
      number: '01',
      title: { en: 'Forest Canopy & Biodiversity', am: 'የደን ጥላ እና ብዝሃ-ህይወት' },
      body: {
        en: 'Traditional Ethiopian shade-grown coffee preserves multi-layered tree canopy that moderates microclimates, stabilizes hillside soils, and maintains habitats for native birds and pollinators.',
        am: 'ባህላዊ የደን ጥላ ቡና ልማት የአካባቢን አየር ንብረት በመጠበቅ፣ አፈርን ከመሸርሸር በመከላከል እና ለተፈጥሮ ህይወት መጠለያ በመሆን ያገለግላል።',
      },
    },
    {
      number: '02',
      title: { en: 'Water Stewardship at Processing', am: 'በማቀነባበሪያ ጊዜ የውሃ ጥበቃ' },
      body: {
        en: 'Responsible wet processing focuses on minimizing unnecessary water waste, using clean separation between pulping and natural drying zones, and encouraging thoughtful wastewater management.',
        am: 'ኃላፊነት ያለው እርጥብ ማቀነባበሪያ የውሃ ብክነትን በመቀነስ እና የአካባቢውን የውሃ ምንጮች በመጠበቅ ላይ ያተኩራል።',
      },
    },
    {
      number: '03',
      title: { en: 'Respectful Grower Relationships', am: 'ፍትሃዊ የአርሶ አደር ግንኙነት' },
      body: {
        en: 'Long-term quality relies on transparent harvest communication, sharing buyer cupping feedback back toward origin, and fostering consistent multi-season partnerships rather than short-term speculation.',
        am: 'ዘላቂ ጥራት በግልጽ መግባባት፣ የጣዕም ግብረ-መልስን ለአምራቾች በማጋራት እና በተከታታይ ዓመታት አጋርነት ላይ ይመሰረታል።',
      },
    },
    {
      number: '04',
      title: { en: 'Honest Certification Communication', am: 'ግልጽ የምስክር ወረቀት መግለጫ' },
      body: {
        en: 'We never claim third-party sustainability labels or audits unless formally verified and current. Buyers seeking certified lots can request confirmation on specific harvest contracts once active.',
        am: 'ያልተረጋገጡ የሶስተኛ ወገን የምስክር ወረቀቶችን አንጠቅስም። የምስክር ወረቀት ያለው ምርት የሚፈልጉ ገዢዎች በውል ወቅት ማረጋገጫ መጠየቅ ይችላሉ።',
      },
    },
  ];

  return (
    <>
      <PageMeta
        title={t({ en: 'Sustainability & Responsible Sourcing', am: 'ዘላቂነት እና ኃላፊነት ያለው አቅርቦት' })}
        description={t({
          en: 'Environmental stewardship, water care, grower relationships, and honest long-term commitments.',
          am: 'የአካባቢ ጥበቃ፣ የውሃ እንክብካቤ፣ የአርሶ አደር ግንኙነት እና ዘላቂ ቁርጠኝነት።',
        })}
      />

      <Hero
        variant="compact"
        image={MEDIA.raisedBeds}
        imageAlt={t({
          en: 'Illustrative photograph of highland coffee drying beds overlooking green forested ridges',
          am: 'በአረንጓዴ ተራሮች አጠገብ ያሉ የቡና ማድረቂያ አልጋዎች (ምሳሌያዊ ፎቶ)',
        })}
        eyebrow={t({ en: 'About Us', am: 'ስለ እኛ' })}
        title={t({ en: 'Sustainability & Stewardship', am: 'ዘላቂነት እና እንክብካቤ' })}
        subtitle={t({
          en: 'Grounded principles for protecting highland ecosystems, respecting coffee growers, and communicating environmental progress honestly.',
          am: 'የከፍተኛ ቦታ ስነ-ምህዳርን ለመጠበቅ፣ አርሶ አደሮችን ለማክበር እና ግልጽ የንግድ አጋርነት ለመገንባት የምንከተላቸው መርሆዎች።',
        })}
      />

      <Section tone="white" bordered spacing="md">
        <Breadcrumbs
          items={[
            { label: t({ en: 'Home', am: 'መነሻ' }), to: '/' },
            { label: t({ en: 'About Us', am: 'ስለ እኛ' }) },
            { label: t({ en: 'Sustainability', am: 'ዘላቂነት' }) },
          ]}
        />
      </Section>

      {/* Commitments Grid */}
      <Section tone="cool" bordered spacing="lg">
        <SectionHeader
          eyebrow={t({ en: 'Four Core Commitments', am: 'አራት ዋና ቁርጠኝነቶች' })}
          title={t({
            en: 'Practical Stewardship Over Slogans',
            am: 'ከቃላት ይልቅ በተግባር የሚታይ እንክብካቤ',
          })}
          description={t({
            en: 'Our sustainability focus prioritizes verifiable agricultural habits and long-term partnership stability rather than unverified claims.',
            am: 'የእኛ የዘላቂነት ትኩረት በሚረጋገጡ የግብርና ልምዶች እና በረጅም ጊዜ አጋርነት ላይ የተመሠረተ ነው።',
          })}
          className="mb-10"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {commitments.map((item) => (
            <div key={item.number} className="bg-white border border-border-cool rounded-sm p-8 space-y-3">
              <p className="text-[12px] font-semibold text-gold-ink tabular-nums">{item.number}.</p>
              <h3 className="font-display text-[26px] leading-[1.2] font-medium text-forest">
                {t(item.title)}
              </h3>
              <p className="text-[14px] leading-[1.7] text-ink-muted">{t(item.body)}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Editorial Feature Band */}
      <Section tone="white" bordered spacing="lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-emerald-brand">
              {t({ en: 'Looking Ahead', am: 'ወደ ፊት' })}
            </p>
            <h2 className="font-display text-[32px] leading-[1.15] font-medium text-forest">
              {t({
                en: 'Building verifiable traceability with every harvest.',
                am: 'በእያንዳንዱ መኸር ሊረጋገጥ የሚችል ክትትል መገንባት።',
              })}
            </h2>
            <p className="text-[15px] leading-[1.7] text-ink-muted">
              {t({
                en: 'As international buyers navigate evolving sustainability and due-diligence expectations, structured documentation from washing station through export sack is increasingly essential. Future phases of this platform are designed to publish verified lot-level records directly from our database.',
                am: 'ዓለም አቀፍ ገዢዎች የሚጠይቁት የጥራት እና የዘላቂነት ማረጋገጫ እየጨመረ በመምጣቱ፣ ግልጽ የሰነድ አያያዝ ወሳኝ ነው። የመተግበሪያው ቀጣይ ምዕራፎች የተረጋገጡ መረጃዎችን ለማቅረብ ተዘጋጅተዋል።',
              })}
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <ButtonLink to="/coffee/origins" variant="primary" size="md">
                <span>{t({ en: 'Explore Coffee Origins', am: 'የቡና መገኛዎችን ይመልከቱ' })}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink to="/contact" variant="secondary" size="md">
                {t({ en: 'Contact Us', am: 'ያግኙን' })}
              </ButtonLink>
            </div>
          </div>
          <div className="lg:col-span-6 space-y-3">
            <div className="border border-border-cool rounded-sm overflow-hidden">
              <SafeImage
                src={MEDIA.heroHighlands}
                alt={t({
                  en: 'Illustrative photograph of forested Ethiopian coffee highlands',
                  am: 'በደን የተሸፈነ የኢትዮጵያ የቡና አካባቢ (ምሳሌያዊ ፎቶ)',
                })}
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
            <IllustrativeMediaNote />
          </div>
        </div>
      </Section>
    </>
  );
}
