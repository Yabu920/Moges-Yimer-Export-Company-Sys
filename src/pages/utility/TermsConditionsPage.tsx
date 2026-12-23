import { FileText } from 'lucide-react';
import { TERMS_CONDITIONS_DRAFT } from '../../data/legal';
import { useLanguage } from '../../context/LanguageContext';
import { Section } from '../../components/ui/Section';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { PageMeta } from '../../components/ui/PageMeta';

export function TermsConditionsPage() {
  const { t } = useLanguage();

  return (
    <>
      <PageMeta
        title={t({ en: 'Terms & Conditions (Draft)', am: 'ውሎች እና ሁኔታዎች (ረቂቅ)' })}
        description={t({
          en: 'Draft Terms and Conditions marked for business owner and legal review before publication.',
          am: 'ከህትመት በፊት በባለቤቱ እና በህግ ባለሙያ መገምገም ያለባቸው ውሎች እና ሁኔታዎች ረቂቅ።',
        })}
      />

      <Section tone="cool" bordered spacing="lg" className="pt-28 md:pt-36">
        <div className="max-w-3xl space-y-5">
          <Breadcrumbs
            items={[
              { label: t({ en: 'Home', am: 'መነሻ' }), to: '/' },
              { label: t({ en: 'Terms & Conditions (Draft)', am: 'ውሎች እና ሁኔታዎች (ረቂቅ)' }) },
            ]}
          />
          <h1 className="font-display text-[36px] md:text-[48px] leading-[1.1] font-medium text-forest">
            {t({ en: 'Terms & Conditions', am: 'ውሎች እና ሁኔታዎች' })}
          </h1>
          <div className="bg-white border border-gold-accent/80 rounded-sm p-4 flex items-start gap-3 text-[13px] leading-[1.6] text-ink-muted">
            <FileText className="w-5 h-5 text-gold-ink shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              <strong className="text-forest">
                {t({ en: 'Draft — Pending Owner & Legal Review:', am: 'ረቂቅ — የባለቤት እና የህግ ግምገማ ያስፈልገዋል፡' })}
              </strong>{' '}
              {t({
                en: 'These draft terms are provided for structural review and do not represent a binding agreement until approved and finalized.',
                am: 'ይህ ረቂቅ በህግ ባለሙያ ተረጋግጦ እስኪታተም ድረስ አስገዳጅ ውል አይደለም።',
              })}
            </p>
          </div>
        </div>
      </Section>

      <Section tone="white" spacing="lg">
        <div className="max-w-3xl space-y-8">
          {TERMS_CONDITIONS_DRAFT.map((section) => (
            <section key={section.id} className="space-y-2.5 pb-6 border-b border-border-cool last:border-b-0">
              <h2 className="font-display text-[26px] leading-[1.2] font-medium text-forest">
                {t(section.title)}
              </h2>
              <p className="text-[15px] leading-[1.75] text-ink-muted">{t(section.body)}</p>
            </section>
          ))}
        </div>
      </Section>
    </>
  );
}
