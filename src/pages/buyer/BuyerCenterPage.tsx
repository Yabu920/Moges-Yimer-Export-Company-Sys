import { ArrowRight } from 'lucide-react';
import { MEDIA } from '../../config/media';
import { FAQ_ITEMS } from '../../data/resources';
import { useLanguage } from '../../context/LanguageContext';
import { Hero } from '../../components/ui/Hero';
import { Section, SectionHeader } from '../../components/ui/Section';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { ButtonLink } from '../../components/ui/Button';
import { Accordion } from '../../components/ui/Accordion';
import { PageMeta } from '../../components/ui/PageMeta';

export function BuyerCenterPage() {
  const { t } = useLanguage();

  const buyerFaqEntries = FAQ_ITEMS.filter(
    (item) => item.categoryId === 'samples' || item.categoryId === 'shipping'
  ).map((item) => ({
    id: item.id,
    kicker: t(item.categoryLabel),
    title: t(item.question),
    content: t(item.answer),
  }));

  const journey = [
    {
      step: '01',
      title: { en: 'Profile Discovery', am: 'መገለጫ መምረጥ' },
      text: {
        en: 'Compare regional flavor expectations across Southwestern Ethiopia, Yirgacheffe, Guji, and Sidama.',
        am: 'በደቡብ ምዕራብ፣ ይርጋጨፌ፣ ጉጂ እና ሲዳማ መካከል የጣዕም መገለጫዎችን ያወዳድሩ።',
      },
    },
    {
      step: '02',
      title: { en: 'Sample Evaluation', am: 'የናሙና ግምገማ' },
      text: {
        en: 'Request green evaluation samples to test roast curves and cup clarity in your own laboratory.',
        am: 'በራስዎ ላቦራቶሪ ለመሞከር የአረንጓዴ ቡና ናሙና ይጠይቁ።',
      },
    },
    {
      step: '03',
      title: { en: 'Quotation & Contracting', am: 'ዋጋ እና ውል' },
      text: {
        en: 'Align on volume, Incoterms (FOB Djibouti / CIF), packaging, delivery timing, and written export contracts.',
        am: 'በመጠን፣ የጭነት ውል፣ ማሸጊያ እና የማድረሻ ጊዜ ላይ በጽሁፍ ውል ይስማሙ።',
      },
    },
    {
      step: '04',
      title: { en: 'PSS & Container Dispatch', am: 'የቅድመ-ጭነት ፍተሻ እና መላክ' },
      text: {
        en: 'Verify consistency via pre-shipment sample prior to loading, export document release, and vessel departure.',
        am: 'ከመጫኑ በፊት ወጥነትን በናሙና ያረጋግጡ እና ሰነዶችን ይቀበሉ።',
      },
    },
  ];

  return (
    <>
      <PageMeta
        title={t({ en: 'Buyer Center', am: 'የገዢዎች ማዕከል' })}
        description={t({
          en: 'International buyer guide covering purchasing journey, sample requests, bulk RFQ guidance, packaging, and buyer FAQs.',
          am: 'የዓለም አቀፍ ገዢዎች መመሪያ፦ የግዥ ሂደት፣ የናሙና ጥያቄ፣ የጅምላ ዋጋ ጥያቄ እና ተደጋጋሚ ጥያቄዎች።',
        })}
      />

      <Hero
        variant="compact"
        image={MEDIA.cuppingLab}
        imageAlt={t({
          en: 'Illustrative photograph of coffee cupping evaluation setup',
          am: 'የቡና ጣዕም ምርመራ ዝግጅት (ምሳሌያዊ ፎቶ)',
        })}
        eyebrow={t({ en: 'For Roasters & Importers', am: 'ለቡና ቆዪዎች እና አስመጪዎች' })}
        title={t({ en: 'International Buyer Center', am: 'የዓለም አቀፍ ገዢዎች ማዕከል' })}
        subtitle={t({
          en: 'Clear purchasing guidance covering green coffee samples, bulk quotations, protective packaging, and common buyer questions.',
          am: 'ስለ አረንጓዴ ቡና ናሙና፣ የጅምላ ዋጋ ጥያቄ፣ ማሸጊያ እና የተለመዱ ጥያቄዎች ግልጽ መመሪያ።',
        })}
      />

      <Section tone="white" bordered spacing="sm">
        <Breadcrumbs
          items={[
            { label: t({ en: 'Home', am: 'መነሻ' }), to: '/' },
            { label: t({ en: 'Buyer Center', am: 'የገዢዎች ማዕከል' }) },
          ]}
        />
      </Section>

      {/* Purchasing Journey */}
      <Section tone="cool" bordered spacing="lg">
        <SectionHeader
          eyebrow={t({ en: 'Purchasing Journey', am: 'የግዥ ጉዞ' })}
          title={t({ en: 'From Inquiry to Arrival', am: 'ከጥያቄ እስከ መድረስ' })}
          className="mb-10"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {journey.map((item) => (
            <div key={item.step} className="bg-white border border-border-cool rounded-sm p-6 space-y-2.5">
              <p className="text-[12px] font-semibold text-gold-ink tabular-nums">{item.step}.</p>
              <h3 className="font-display text-[24px] leading-[1.2] font-medium text-forest">
                {t(item.title)}
              </h3>
              <p className="text-[14px] leading-[1.65] text-ink-muted">{t(item.text)}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Sample vs Bulk Guidance */}
      <Section tone="white" bordered spacing="lg">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-surface-cool border border-border-cool rounded-sm p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-emerald-brand">
                {t({ en: 'Sample Instructions', am: 'የናሙና መመሪያ' })}
              </p>
              <h2 className="font-display text-[30px] leading-[1.16] font-medium text-forest">
                {t({ en: 'Preparing a Sample Request', am: 'የናሙና ጥያቄ ማዘጋጀት' })}
              </h2>
              <p className="text-[15px] leading-[1.68] text-ink-muted">
                {t({
                  en: 'Include your company name, cupping lab destination, preferred Ethiopian coffee regions, and whether you wish to compare washed, natural, or both preparation styles.',
                  am: 'የኩባንያዎን ስም፣ የማድረሻ አድራሻ፣ የሚፈልጉትን ክልል እና የአዘገጃጀት ዓይነት ያካትቱ።',
                })}
              </p>
            </div>
            <div>
              <ButtonLink to="/request-sample" variant="primary" size="md">
                <span>{t({ en: 'Open Sample Request Form', am: 'የናሙና ቅጽ ክፈት' })}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>

          <div className="bg-surface-cool border border-border-cool rounded-sm p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-gold-ink">
                {t({ en: 'Bulk RFQ Guidance', am: 'የጅምላ ዋጋ መመሪያ' })}
              </p>
              <h2 className="font-display text-[30px] leading-[1.16] font-medium text-forest">
                {t({ en: 'Preparing a Bulk Quotation (RFQ)', am: 'የጅምላ ዋጋ ጥያቄ (RFQ) ማዘጋጀት' })}
              </h2>
              <p className="text-[15px] leading-[1.68] text-ink-muted">
                {t({
                  en: 'Outline approximate container or consolidated volume, preferred Incoterms (FOB Djibouti or CIF), inner liner packaging preference, and your target arrival window.',
                  am: 'ግምታዊ መጠን፣ የጭነት ውል (FOB ወይም CIF)፣ የማሸጊያ ምርጫ እና የመድረሻ ጊዜዎን ይግለጹ።',
                })}
              </p>
            </div>
            <div>
              <ButtonLink to="/request-quote" variant="emerald" size="md">
                <span>{t({ en: 'Open Bulk RFQ Form', am: 'የዋጋ መጠየቂያ ቅጽ ክፈት' })}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>
        </div>
      </Section>

      {/* Buyer FAQs */}
      <Section tone="cool" spacing="lg">
        <div className="max-w-4xl space-y-8">
          <SectionHeader
            eyebrow={t({ en: 'Buyer FAQs', am: 'የገዢዎች ጥያቄዎች' })}
            title={t({ en: 'Samples, Packaging & Shipment Questions', am: 'ስለ ናሙና፣ ማሸጊያ እና ጭነት' })}
          />
          <Accordion entries={buyerFaqEntries} />
          <div>
            <ButtonLink to="/resources/faq" variant="secondary" size="md">
              {t({ en: 'View All FAQs', am: 'ሁሉንም ጥያቄዎች ይመልከቱ' })}
            </ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
