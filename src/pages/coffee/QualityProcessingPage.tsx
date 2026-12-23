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

export function QualityProcessingPage() {
  const { t } = useLanguage();

  const steps = [
    {
      num: '01',
      title: { en: 'Selective Harvesting', am: 'መርጦ መልቀም' },
      body: {
        en: 'Multiple harvest passes target fully ripe crimson cherries, establishing natural sweetness before processing begins.',
        am: 'በተደጋጋሚ ዙር የበሰሉ ቀይ ፍሬዎችን መርጦ መልቀም የተፈጥሮ ጣፋጭነትን ያረጋግጣል።',
      },
    },
    {
      num: '02',
      title: { en: 'Sorting & Processing', am: 'መለየት እና ማቀነባበር' },
      body: {
        en: 'Cherries are sorted visually and prepared either via wet pulping and fermentation (washed) or whole-cherry preparation (natural).',
        am: 'ፍሬዎች በጥንቃቄ ተለይተው በታጠበ ወይም በተፈጥሮ ዘዴ ይዘጋጃሉ።',
      },
    },
    {
      num: '03',
      title: { en: 'Raised-Bed Drying', am: 'በአልጋ ላይ ማድረቅ' },
      body: {
        en: 'Even airflow across elevated beds, thin layers, and regular turning reduce moisture steadily while preventing defects.',
        am: 'ወጥ የአየር ዝውውር እና መደበኛ ማገላበጥ እርጥበትን በእኩልነት በመቀነስ እንከንን ይከላከላል።',
      },
    },
    {
      num: '04',
      title: { en: 'Dry-Milling & Grading', am: 'ማበጠር እና ደረጃ መስጠት' },
      body: {
        en: 'Rested coffee is hulled, screen-sorted for size uniformity, density-separated, and inspected for primary and secondary defects.',
        am: 'የደረቀው ቡና ተፈጭቶ በመጠን፣ በክብደት እና በእንከን ቁጥጥር ይለያል።',
      },
    },
    {
      num: '05',
      title: { en: 'Cupping & Evaluation', am: 'የጣዕም ምርመራ' },
      body: {
        en: 'Sample roasting and sensory cupping assess fragrance, aroma, acidity, sweetness, balance, and cup cleanliness before shipping approval.',
        am: 'የናሙና ቆይታ እና ቅምሻ መዓዛን፣ ጣፋጭነትን እና ንጹህ ጣዕምን ከመላክ በፊት ያረጋግጣል።',
      },
    },
    {
      num: '06',
      title: { en: 'Export Preparation', am: 'የኤክስፖርት ዝግጅት' },
      body: {
        en: 'Approved green coffee is packed in protective export bags with inner liners, stenciled for lot clarity, and matched with export certificates.',
        am: 'ጥራቱ የተረጋገጠው ቡና በመከላከያ ማሸጊያ ተከትቶ ከአስፈላጊ ሰነዶች ጋር ይዘጋጃል።',
      },
    },
  ];

  return (
    <>
      <PageMeta
        title={t({ en: 'Quality & Processing', am: 'ጥራት እና አዘገጃጀት' })}
        description={t({
          en: 'Detailed overview of Ethiopian coffee harvesting, washed and natural processing, raised-bed drying, grading, cupping, and export preparation.',
          am: 'ስለ ኢትዮጵያ ቡና አሰባሰብ፣ የታጠበ እና የተፈጥሮ አዘገጃጀት፣ ማድረቅ፣ ደረጃ መስጠት እና የጣዕም ምርመራ።',
        })}
      />

      <Hero
        variant="compact"
        image={MEDIA.cuppingLab}
        imageAlt={t({
          en: 'Illustrative photograph of coffee cupping bowls and green coffee trays',
          am: 'የቡና መቅመሻ ስኒዎች እና ናሙና ሳህኖች (ምሳሌያዊ ፎቶ)',
        })}
        eyebrow={t({ en: 'Our Coffee', am: 'ቡናዎቻችን' })}
        title={t({ en: 'Quality & Processing Standards', am: 'የጥራት እና የአዘገጃጀት መርሆዎች' })}
        subtitle={t({
          en: 'How harvesting discipline, washed and natural preparation, raised-bed drying, and cupping evaluation protect Ethiopian cup character.',
          am: 'ጥንቃቄ የተሞላበት መልቀም፣ ማቀነባበር፣ ማድረቅ እና የጣዕም ምርመራ የኢትዮጵያን ቡና ጥራት እንዴት እንደሚጠብቁ።',
        })}
      />

      <Section tone="white" bordered spacing="sm">
        <Breadcrumbs
          items={[
            { label: t({ en: 'Home', am: 'መነሻ' }), to: '/' },
            { label: t({ en: 'Our Coffee', am: 'ቡናዎቻችን' }) },
            { label: t({ en: 'Quality & Processing', am: 'ጥራት እና አዘገጃጀት' }) },
          ]}
        />
      </Section>

      {/* Washed vs Natural Comparison */}
      <Section tone="cool" bordered spacing="lg">
        <SectionHeader
          eyebrow={t({ en: 'Processing Methods', am: 'የአዘገጃጀት ዘዴዎች' })}
          title={t({ en: 'Washed vs. Sun-Dried Natural', am: 'የታጠበ እና የተፈጥሮ አዘገጃጀት' })}
          className="mb-10"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <article className="bg-white border border-border-cool rounded-sm overflow-hidden flex flex-col">
            <div className="aspect-[16/10] w-full overflow-hidden border-b border-border-cool">
              <SafeImage
                src={MEDIA.washedGreenBeans}
                alt={t({
                  en: 'Illustrative photograph of washed Ethiopian green coffee beans',
                  am: 'የታጠቡ አረንጓዴ የኢትዮጵያ ቡና ፍሬዎች (ምሳሌያዊ ፎቶ)',
                })}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-8 space-y-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-emerald-brand">
                {t({ en: 'Wet Process', am: 'እርጥብ ዝግጅት' })}
              </p>
              <h3 className="font-display text-[30px] font-medium text-forest">
                {t({ en: 'Washed Arabica', am: 'የታጠበ አረቢካ' })}
              </h3>
              <p className="text-[14px] leading-[1.7] text-ink-muted">
                {t({
                  en: 'Fruit skin and mucilage are removed cleanly through pulping, controlled fermentation, and washing before parchment is dried on raised beds. The result emphasizes crisp acidity, floral lift, and transparent origin flavor.',
                  am: 'ልጣጩ እና ሙጫው በመታጠብ ከተወገደ በኋላ ቡናው በአልጋ ላይ ይደርቃል። ይህ ንጹህ አሲድነት፣ የአበባ መዓዛ እና ግልጽ ጣዕም ያጎላል።',
                })}
              </p>
            </div>
          </article>

          <article className="bg-white border border-border-cool rounded-sm overflow-hidden flex flex-col">
            <div className="aspect-[16/10] w-full overflow-hidden border-b border-border-cool">
              <SafeImage
                src={MEDIA.raisedBeds}
                alt={t({
                  en: 'Illustrative photograph of natural Ethiopian coffee cherries drying on raised beds',
                  am: 'በአልጋ ላይ የሚደርቁ የተፈጥሮ ቡና ፍሬዎች (ምሳሌያዊ ፎቶ)',
                })}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-8 space-y-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-gold-ink">
                {t({ en: 'Dry Process', am: 'ደረቅ ዝግጅት' })}
              </p>
              <h3 className="font-display text-[30px] font-medium text-forest">
                {t({ en: 'Sun-Dried Natural Arabica', am: 'በፀሐይ የደረቀ ተፈጥሯዊ አረቢካ' })}
              </h3>
              <p className="text-[14px] leading-[1.7] text-ink-muted">
                {t({
                  en: 'Whole ripe cherries are dried slowly in the fruit skin across elevated mesh tables with regular turning. This classic method imparts rounded sweetness, berry aromatics, and richer body.',
                  am: 'ሙሉ የበሰሉ ፍሬዎች ከልጣጫቸው ጋር በአልጋ ላይ ቀስ ብለው ይደርቃሉ። ይህ ዘዴ የበለፀገ የፍራፍሬ ጣፋጭነት እና ውፍረት ያስገኛል።',
                })}
              </p>
            </div>
          </article>
        </div>
        <IllustrativeMediaNote className="mt-5" />
      </Section>

      {/* Six-Step Quality Workflow */}
      <Section tone="white" bordered spacing="lg">
        <SectionHeader
          eyebrow={t({ en: 'End-to-End Quality Chain', am: 'የጥራት ሂደት' })}
          title={t({ en: 'Six Checkpoints From Harvest to Export', am: 'ከመኸር እስከ ኤክስፖርት ስድስት ደረጃዎች' })}
          className="mb-10"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step) => (
            <div key={step.num} className="border border-border-cool rounded-sm p-6 bg-surface-cool space-y-2.5">
              <p className="text-[12px] font-semibold text-emerald-brand tabular-nums">{step.num}.</p>
              <h3 className="font-display text-[24px] leading-[1.2] font-medium text-forest">
                {t(step.title)}
              </h3>
              <p className="text-[14px] leading-[1.65] text-ink-muted">{t(step.body)}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink to="/request-sample" variant="emerald" size="md">
            <span>{t({ en: 'Request Evaluation Sample', am: 'የግምገማ ናሙና ይጠይቁ' })}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </ButtonLink>
          <ButtonLink to="/services" variant="secondary" size="md">
            {t({ en: 'View Export Services', am: 'የኤክስፖርት አገልግሎቶች' })}
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
