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

export function OurStoryPage() {
  const { t } = useLanguage();

  const values = [
    {
      number: '01',
      title: { en: 'Origin Integrity', am: 'የመገኛ ታማኝነት' },
      body: {
        en: 'Accurate regional representation from harvest collection through final export preparation, never overstating traceability or certifications.',
        am: 'ከምርት መሰብሰብ እስከ ኤክስፖርት ዝግጅት ድረስ ትክክለኛ የመገኛ መረጃ እና ግልጽነት።',
      },
    },
    {
      number: '02',
      title: { en: 'Disciplined Preparation', am: 'ጥንቃቄ የተሞላበት ዝግጅት' },
      body: {
        en: 'Consistent focus on ripe cherry sorting, even drying, clean dry-milling, and sensory alignment before contract dispatch.',
        am: 'የበሰሉ ፍሬዎችን መምረጥ፣ ወጥ ማድረቅ፣ ንጹህ ማበጠር እና ከመላክ በፊት የጣዕም ምርመራ።',
      },
    },
    {
      number: '03',
      title: { en: 'Long-Term Partnerships', am: 'ዘላቂ አጋርነት' },
      body: {
        en: 'Building dependable multi-season relationships with both Ethiopian coffee growers and international specialty buyers.',
        am: 'ከኢትዮጵያ የቡና አምራቾች እና ከዓለም አቀፍ ገዢዎች ጋር ዘላቂ የንግድ ግንኙነት መገንባት።',
      },
    },
    {
      number: '04',
      title: { en: 'Clear Trade Communication', am: 'ግልጽ የንግድ መግባባት' },
      body: {
        en: 'Straightforward expectations around sampling, offer sheets, protective packing, documentation, and shipment planning.',
        am: 'ስለ ናሙና፣ የዋጋ ዝርዝር፣ ማሸጊያ፣ ሰነዶች እና የጭነት እቅድ ግልጽ መረጃ መስጠት።',
      },
    },
  ];

  return (
    <>
      <PageMeta
        title={t({ en: 'Our Story', am: 'ታሪካችን' })}
        description={t({
          en: 'Mission, vision, sourcing philosophy, and buyer commitment of Moges Yimer Beyene Coffee Exporter.',
          am: 'የሞገስ ይመር በየነ ቡና ላኪ ተልዕኮ፣ ራዕይ እና የአቅርቦት መርህ።',
        })}
      />

      <Hero
        variant="compact"
        image={MEDIA.heroHighlands}
        imageAlt={t({
          en: 'Illustrative photograph of misty Ethiopian highland coffee forests',
          am: 'በኢትዮጵያ ከፍተኛ ቦታዎች ያለ የቡና ደን (ምሳሌያዊ ፎቶ)',
        })}
        eyebrow={t({ en: 'About Us', am: 'ስለ እኛ' })}
        title={t({ en: 'Rooted in Ethiopian Coffee Heritage', am: 'በኢትዮጵያ የቡና ቅርስ የታነፀ' })}
        subtitle={t({
          en: 'Connecting the depth of Ethiopia’s highland Arabica regions with international roasters who value honest origin communication.',
          am: 'የኢትዮጵያን ከፍተኛ ቦታ አረቢካ ቡና ቅርስ ግልጽነትን ከሚያከብሩ ዓለም አቀፍ ገዢዎች ጋር ማገናኘት።',
        })}
      />

      {/* Breadcrumbs + Company Intro */}
      <Section tone="white" bordered spacing="md">
        <div className="space-y-10">
          <Breadcrumbs
            items={[
              { label: t({ en: 'Home', am: 'መነሻ' }), to: '/' },
              { label: t({ en: 'About Us', am: 'ስለ እኛ' }) },
              { label: t({ en: 'Our Story', am: 'ታሪካችን' }) },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-gold-ink">
                {t({ en: 'Company Introduction', am: 'የኩባንያው መግቢያ' })}
              </p>
              <h2 className="font-display text-[32px] md:text-[40px] leading-[1.14] font-medium text-forest">
                {t({
                  en: 'Moges Yimer Beyene Coffee Exporter',
                  am: 'ሞገስ ይመር በየነ ቡና ላኪ',
                })}
              </h2>
              <p className="font-am text-[15px] text-emerald-brand font-medium">
                {t({
                  en: 'መሠረቱ ኢትዮጵያ። ለዓለም የበቀለ።',
                  am: 'መሠረቱ ኢትዮጵያ። ለዓለም የበቀለ።',
                })}
              </p>
            </div>
            <div className="lg:col-span-7 space-y-5 text-[15px] md:text-[16px] leading-[1.75] text-ink-muted">
              <p>
                {t({
                  en: 'Moges Yimer Beyene Coffee Exporter is built to serve specialty coffee importers, roasters, wholesalers, and distributors seeking Ethiopian green Arabica with disciplined preparation and transparent communication.',
                  am: 'ሞገስ ይመር በየነ ቡና ላኪ ጥራት ያለው እና ግልጽ የሆነ የኢትዮጵያ አረንጓዴ አረቢካ ቡና ለሚፈልጉ ዓለም አቀፍ ገዢዎች፣ ቡና ቆዪዎች እና አከፋፋዮች አገልግሎት ለመስጠት የተቋቋመ ነው።',
                })}
              </p>
              <p>
                {t({
                  en: 'Rather than relying on vague claims, our platform emphasizes clear regional profiles, honest explanations of wet and dry preparation, and realistic guidance on sample evaluation and international export documentation. Verified company milestones, licensing references, and operational records will be published only after direct owner confirmation.',
                  am: 'ድረ-ገጻችን ግልጽ የመገኛ መገለጫዎችን፣ ትክክለኛ የአዘገጃጀት ማብራሪያዎችን እና ተጨባጭ የኤክስፖርት መመሪያዎችን ያቀርባል። የተረጋገጡ የኩባንያው ታሪካዊ መረጃዎች በባለቤቱ ማረጋገጫ ብቻ ይታተማሉ።',
                })}
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Mission & Vision Split */}
      <Section tone="cool" bordered spacing="lg">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-border-cool rounded-sm p-8 md:p-10 space-y-4">
            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-emerald-brand">
              {t({ en: 'Mission', am: 'ተልዕኮ' })}
            </p>
            <h2 className="font-display text-[30px] leading-[1.18] font-medium text-forest">
              {t({
                en: 'Deliver carefully prepared Ethiopian green coffee with transparent buyer service.',
                am: 'በጥንቃቄ የተዘጋጀ የኢትዮጵያ አረንጓዴ ቡና በግልጽ አገልግሎት ማቅረብ።',
              })}
            </h2>
            <p className="text-[15px] leading-[1.7] text-ink-muted">
              {t({
                en: 'To support international coffee buyers with honest regional sourcing, careful physical and sensory review, protective export packing, and dependable communication from first sample through shipment arrival.',
                am: 'ዓለም አቀፍ የቡና ገዢዎችን በታማኝ የመገኛ አቅርቦት፣ ጥንቃቄ የተሞላበት የጥራት ምርመራ እና አስተማማኝ የጭነት መግባባት መደገፍ።',
              })}
            </p>
          </div>

          <div className="bg-forest text-white border border-forest rounded-sm p-8 md:p-10 space-y-4">
            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-gold-accent">
              {t({ en: 'Vision', am: 'ራዕይ' })}
            </p>
            <h2 className="font-display text-[30px] leading-[1.18] font-medium text-white">
              {t({
                en: 'A trusted bridge between Ethiopian coffee heritage and global roasteries.',
                am: 'በኢትዮጵያ የቡና ቅርስ እና በዓለም አቀፍ ገዢዎች መካከል ታማኝ ድልድይ መሆን።',
              })}
            </h2>
            <p className="text-[15px] leading-[1.7] text-ink-on-dark">
              {t({
                en: 'To earn enduring partnerships across specialty coffee markets by pairing respect for Ethiopian growers and land stewardship with disciplined international trade execution.',
                am: 'ለኢትዮጵያ አርሶ አደሮች እና ለአካባቢ ጥበቃ አክብሮትን ከተደራጀ ዓለም አቀፍ የንግድ አፈጻጸም ጋር በማጣመር ዘላቂ አጋርነት መመስረት።',
              })}
            </p>
          </div>
        </div>
      </Section>

      {/* Core Values */}
      <Section tone="white" bordered spacing="lg">
        <SectionHeader
          eyebrow={t({ en: 'Guiding Principles', am: 'መሪ እሴቶች' })}
          title={t({ en: 'How We Approach Coffee Export', am: 'የቡና ኤክስፖርት አካሄዳችን' })}
          className="mb-10"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((item) => (
            <div
              key={item.number}
              className="border-t border-border-strong pt-5 space-y-3"
            >
              <p className="text-[12px] font-semibold text-gold-ink tabular-nums">{item.number}.</p>
              <h3 className="font-display text-[24px] leading-[1.2] font-medium text-forest">
                {t(item.title)}
              </h3>
              <p className="text-[14px] leading-[1.65] text-ink-muted">{t(item.body)}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Ethiopian Heritage & Buyer Commitment */}
      <Section tone="cool" spacing="lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-3">
            <div className="border border-border-cool rounded-sm overflow-hidden bg-white">
              <SafeImage
                src={MEDIA.redCherries}
                alt={t({
                  en: 'Illustrative photograph of ripe Ethiopian Arabica cherries in a basket',
                  am: 'በቅርጫት የተሰበሰቡ ቀይ የቡና ፍሬዎች (ምሳሌያዊ ፎቶ)',
                })}
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
            <IllustrativeMediaNote />
          </div>

          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-emerald-brand">
              {t({ en: 'Sourcing Philosophy & Buyer Commitment', am: 'የአቅርቦት መርህ እና ቃል-ኪዳን' })}
            </p>
            <h2 className="font-display text-[32px] leading-[1.15] font-medium text-forest">
              {t({
                en: 'Respect for the birthplace of Arabica coffee.',
                am: 'ለአረቢካ ቡና መገኛ ክብር መስጠት።',
              })}
            </h2>
            <p className="text-[15px] leading-[1.7] text-ink-muted">
              {t({
                en: 'Ethiopia’s coffee regions are extraordinarily diverse in altitude, shade cover, heirloom genetics, and processing traditions. Our sourcing philosophy respects these differences by keeping washed and natural styles distinct and providing roasters with clear evaluation samples before commercial commitments.',
                am: 'የኢትዮጵያ የቡና ክልሎች በከፍታ፣ በደን ጥላ እና በአዘገጃጀት ባህል እጅግ የተለያዩ ናቸው። የእኛ መርህ የታጠቡ እና የተፈጥሮ ቡናዎችን ለይቶ በማቅረብ ገዢዎች ከውል በፊት በናሙና እንዲያረጋግጡ ማስቻል ነው።',
              })}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <ButtonLink to="/about/our-farm" variant="primary" size="md">
                <span>{t({ en: 'Explore Our Farm Approach', am: 'የእርሻ አካሄዳችንን ይመልከቱ' })}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink to="/buyer-center" variant="secondary" size="md">
                {t({ en: 'Visit Buyer Center', am: 'የገዢዎች ማዕከል' })}
              </ButtonLink>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
