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

export function ServicesPage() {
  const { t } = useLanguage();

  const packagingOptions = [
    {
      name: { en: '60 kg Jute Sack + Hermetic Liner', am: '60 ኪ.ግ ጆንያ ከውስጣዊ መከላከያ ጋር' },
      bestFor: { en: 'Standard maritime specialty exports', am: 'መደበኛ የባህር ኤክስፖርት ጭነት' },
      detail: {
        en: 'Food-grade barrier liner inside breathable natural jute helps stabilize moisture and preserve delicate aromatics during sea transit.',
        am: 'ውስጣዊ የመከላከያ ላስቲክ እርጥበትን በመቆጣጠር መዓዛን በባህር ጉዞ ወቅት ይጠብቃል።',
      },
    },
    {
      name: { en: 'Standard 60 kg Jute Sack', am: 'መደበኛ 60 ኪ.ግ ጆንያ' },
      bestFor: { en: 'Conventional contract preferences', am: 'መደበኛ የውል ምርጫዎች' },
      detail: {
        en: 'Traditional woven export sacks clearly marked for lot identification, subject to buyer instructions and destination requirements.',
        am: 'በግልጽ ምልክት የተደረገባቸው ባህላዊ የኤክስፖርት ጆንያዎች።',
      },
    },
    {
      name: { en: 'Vacuum Packs / Cartons (On Request)', am: 'ቫክዩም ማሸጊያ / ካርቶን (በጥያቄ)' },
      bestFor: { en: 'Select specialty or air-cargo lots', am: 'ልዩ ወይም የአየር ጭነት ምርቶች' },
      detail: {
        en: 'Feasibility and pricing for smaller protective carton formats are confirmed per order based on milling and material availability.',
        am: 'አነስተኛ የካርቶን ማሸጊያ አማራጮች በትዕዛዝ ጊዜ በተገኝነት መሠረት ይረጋገጣሉ።',
      },
    },
  ];

  const documents = [
    { en: 'Commercial Invoice & Packing List', am: 'የንግድ ደረሰኝ እና የማሸጊያ ዝርዝር' },
    { en: 'Certificate of Origin', am: 'የመገኛ ምስክር ወረቀት' },
    { en: 'Phytosanitary Certificate', am: 'የእፅዋት ጤና ምስክር ወረቀት' },
    { en: 'Bill of Lading (Ocean / Air Waybill)', am: 'የጭነት ሰነድ (Bill of Lading)' },
    { en: 'Weight & Quality Inspection Documentation', am: 'የክብደት እና የጥራት ምርመራ ሰነድ' },
    { en: 'Additional Buyer-Specified Import Forms', am: 'በገዢው የሚጠየቁ ተጨማሪ ሰነዶች' },
  ];

  const howToBuy = [
    {
      num: '01',
      title: { en: 'Share Your Brief', am: 'ፍላጎትዎን ያጋሩ' },
      desc: {
        en: 'Indicate preferred Ethiopian region, washed or natural style, approximate volume, and target destination port.',
        am: 'የሚፈልጉትን ክልል፣ አዘገጃጀት፣ ግምታዊ መጠን እና የመድረሻ ወደብ ያሳውቁ።',
      },
    },
    {
      num: '02',
      title: { en: 'Evaluate Samples', am: 'ናሙና ይገምግሙ' },
      desc: {
        en: 'Cup offer samples in your roastery to confirm sensory character before proceeding to contract confirmation.',
        am: 'ውል ከመፈጸምዎ በፊት የአቅርቦት ናሙናዎችን በራስዎ ላቦራቶሪ ይቅመሱ።',
      },
    },
    {
      num: '03',
      title: { en: 'Confirm Terms & Pre-Shipment Review', am: 'ውል እና የቅድመ-ጭነት ፍተሻ' },
      desc: {
        en: 'Align on written Incoterms, protective packaging, payment structure, and pre-shipment sample approval.',
        am: 'በጽሁፍ ውል፣ ማሸጊያ፣ ክፍያ እና ከመላክ በፊት ናሙና ማረጋገጫ ላይ ይስማሙ።',
      },
    },
    {
      num: '04',
      title: { en: 'Dispatch & Documentation', am: 'ጭነት እና ሰነዶች' },
      desc: {
        en: 'Container loading, export documentation dispatch, and vessel tracking coordination via the Djibouti corridor.',
        am: 'የኮንቴይነር መጫን፣ የኤክስፖርት ሰነድ መላክ እና በጅቡቲ መስመር የመርከብ ቅንጅት።',
      },
    },
  ];

  return (
    <>
      <PageMeta
        title={t({ en: 'Export Services', am: 'የኤክስፖርት አገልግሎቶች' })}
        description={t({
          en: 'Green coffee sourcing considerations, export packaging options, documentation, logistics coordination, and how to buy guide.',
          am: 'የቡና አቅርቦት፣ የማሸጊያ አማራጮች፣ የኤክስፖርት ሰነዶች፣ ሎጂስቲክስ እና የግዥ መመሪያ።',
        })}
      />

      <Hero
        variant="compact"
        image={MEDIA.juteWarehouse}
        imageAlt={t({
          en: 'Illustrative photograph of neatly stacked burlap green coffee export sacks',
          am: 'በመጋዘን የተደረደሩ የኤክስፖርት ቡና ጆንያዎች (ምሳሌያዊ ፎቶ)',
        })}
        eyebrow={t({ en: 'Export', am: 'ኤክስፖርት' })}
        title={t({ en: 'International Export Services', am: 'ዓለም አቀፍ የኤክስፖርት አገልግሎቶች' })}
        subtitle={t({
          en: 'Practical guidance on sourcing alignment, protective export packaging, documentation, and shipment coordination for global coffee buyers.',
          am: 'ለዓለም አቀፍ የቡና ገዢዎች የተዘጋጀ የአቅርቦት፣ ማሸጊያ፣ ሰነድ እና የጭነት ቅንጅት መረጃ።',
        })}
      />

      <Section tone="white" bordered spacing="sm">
        <Breadcrumbs
          items={[
            { label: t({ en: 'Home', am: 'መነሻ' }), to: '/' },
            { label: t({ en: 'Services', am: 'አገልግሎቶች' }) },
          ]}
        />
      </Section>

      {/* Packaging Options */}
      <Section tone="cool" bordered spacing="lg">
        <SectionHeader
          eyebrow={t({ en: 'Packaging Options', am: 'የማሸጊያ አማራጮች' })}
          title={t({ en: 'Protecting Green Coffee in Transit', am: 'አረንጓዴ ቡናን በጉዞ ወቅት መጠበቅ' })}
          description={t({
            en: 'Common export packing standards designed to safeguard bean moisture stability and cup quality from origin warehouse to destination roastery.',
            am: 'የቡናን እርጥበት እና ጣዕም ከመጋዘን እስከ መድረሻ ለመጠበቅ የተዘጋጁ መደበኛ ማሸጊያዎች።',
          })}
          className="mb-10"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {packagingOptions.map((opt) => (
            <div key={opt.name.en} className="bg-white border border-border-cool rounded-sm p-7 space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-gold-ink">
                {t(opt.bestFor)}
              </p>
              <h3 className="font-display text-[25px] leading-[1.2] font-medium text-forest">
                {t(opt.name)}
              </h3>
              <p className="text-[14px] leading-[1.68] text-ink-muted">{t(opt.detail)}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Documentation & Logistics Split */}
      <Section tone="white" bordered spacing="lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-emerald-brand">
              {t({ en: 'Export Compliance & Logistics', am: 'ሰነዶች እና ትራንስፖርት' })}
            </p>
            <h2 className="font-display text-[32px] md:text-[40px] leading-[1.15] font-medium text-forest">
              {t({
                en: 'Standard documentation for smooth customs clearance.',
                am: 'ለተቀላጠፈ ጉምሩክ ማለፊያ መደበኛ የኤክስፖርት ሰነዶች።',
              })}
            </h2>
            <p className="text-[15px] leading-[1.7] text-ink-muted">
              {t({
                en: 'Every destination country maintains distinct import rules. Below are the core export records commonly coordinated alongside maritime shipments departing through the Port of Djibouti.',
                am: 'እያንዳንዱ መድረሻ ሀገር የራሱ የገቢ ደንብ አለው። ከታች ያሉት በጅቡቲ ወደብ በኩል ከሚላኩ ጭነቶች ጋር በተለምዶ የሚዘጋጁ ዋና ሰነዶች ናቸው።',
              })}
            </p>
            <ul className="divide-y divide-border-cool border-t border-b border-border-cool">
              {documents.map((doc) => (
                <li key={doc.en} className="py-3 text-[14px] font-medium text-forest">
                  {t(doc)}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 space-y-3">
            <div className="border border-border-cool rounded-sm overflow-hidden">
              <SafeImage
                src={MEDIA.juteWarehouse}
                alt={t({
                  en: 'Illustrative photograph of green coffee export sacks arranged inside a warehouse',
                  am: 'በመጋዘን የተደረደሩ የኤክስፖርት ቡና ጆንያዎች (ምሳሌያዊ ፎቶ)',
                })}
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
            <IllustrativeMediaNote />
          </div>
        </div>
      </Section>

      {/* How to Buy */}
      <Section tone="cool" bordered spacing="lg">
        <SectionHeader
          eyebrow={t({ en: 'How to Buy', am: 'የግዥ ሂደት' })}
          title={t({ en: 'Four Steps to Start Importing', am: 'መግዛት ለመጀመር አራት እርምጃዎች' })}
          className="mb-10"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {howToBuy.map((step) => (
            <div key={step.num} className="bg-white border border-border-cool rounded-sm p-6 space-y-2.5">
              <p className="text-[12px] font-semibold text-emerald-brand tabular-nums">{step.num}.</p>
              <h3 className="font-display text-[23px] leading-[1.2] font-medium text-forest">
                {t(step.title)}
              </h3>
              <p className="text-[14px] leading-[1.65] text-ink-muted">{t(step.desc)}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Contextual Buyer CTA */}
      <Section tone="forest" spacing="lg">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-gold-accent">
              {t({ en: 'Buyer Desk', am: 'የገዢዎች ክፍል' })}
            </p>
            <h2 className="font-display text-[32px] md:text-[40px] leading-[1.14] font-medium text-white">
              {t({
                en: 'Explore our Buyer Center or prepare a quotation request.',
                am: 'የገዢዎች ማዕከልን ይጎብኙ ወይም የዋጋ ጥያቄ ያዘጋጁ።',
              })}
            </h2>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <ButtonLink to="/request-quote" variant="emerald" size="lg">
              <span>{t({ en: 'Request a Quote', am: 'ዋጋ ይጠይቁ' })}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink to="/buyer-center" variant="outlineDark" size="lg">
              {t({ en: 'Buyer Center', am: 'የገዢዎች ማዕከል' })}
            </ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
