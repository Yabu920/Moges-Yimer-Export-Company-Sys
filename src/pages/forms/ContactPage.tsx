import { useState, type FormEvent } from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { MEDIA } from '../../config/media';
import { useLanguage } from '../../context/LanguageContext';
import { extractFieldErrors, getContactSchema } from '../../lib/validation';
import {
  ApiRequestError,
  submitContactInquiry,
  type InquiryCreatedPayload,
} from '../../services/api';
import { Hero } from '../../components/ui/Hero';
import { Section } from '../../components/ui/Section';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { Button, ButtonLink } from '../../components/ui/Button';
import { SelectField, TextArea, TextInput } from '../../components/ui/FormField';
import { SubmissionBoundaryNotice } from '../../components/ui/SubmissionBoundaryNotice';
import { PageMeta } from '../../components/ui/PageMeta';

function createSubmissionKey(): string {
  return typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
    ? crypto.randomUUID()
    : `sub-${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;
}

export function ContactPage() {
  const { language, t } = useLanguage();

  const [values, setValues] = useState({
    companyName: '',
    contactName: '',
    email: '',
    country: '',
    topic: 'general',
    message: '',
    website: '', // anti-spam honeypot
  });
  const [idempotencyKey, setIdempotencyKey] = useState<string>(() => createSubmissionKey());
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<InquiryCreatedPayload | null>(null);

  const resetForm = () => {
    setValues({
      companyName: '',
      contactName: '',
      email: '',
      country: '',
      topic: 'general',
      message: '',
      website: '',
    });
    setErrors({});
    setSubmitError(null);
    setConfirmation(null);
    setIdempotencyKey(createSubmissionKey());
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitError(null);

    const result = getContactSchema(language).safeParse(values);
    if (!result.success) {
      setErrors(extractFieldErrors(result.error));
      setConfirmation(null);
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      const response = await submitContactInquiry({
        ...result.data,
        idempotencyKey,
        website: values.website,
      });
      setConfirmation(response);
      setIdempotencyKey(createSubmissionKey());
    } catch (err) {
      setConfirmation(null);
      if (err instanceof ApiRequestError) {
        if (err.fieldErrors) {
          setErrors(err.fieldErrors);
        }
        setSubmitError(err.message);
      } else {
        setSubmitError(
          t({
            en: 'Unable to submit your inquiry right now. Please try again later.',
            am: 'ጥያቄዎን አሁን መላክ አልተቻለም። እባክዎ ቆይተው እንደገና ይሞክሩ።',
          })
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageMeta
        title={t({ en: 'Contact Us', am: 'ያግኙን' })}
        description={t({
          en: 'Send a sourcing, partnership, or export documentation inquiry to Moges Yimer Beyene Coffee Exporter.',
          am: 'ስለ ቡና አቅርቦት፣ አጋርነት ወይም ሰነዶች ለሞገስ ይመር በየነ ቡና ላኪ መልዕክት ይላኩ።',
        })}
      />

      <Hero
        variant="compact"
        image={MEDIA.heroHighlands}
        imageAlt={t({
          en: 'Illustrative photograph of Ethiopian highland coffee slopes',
          am: 'የኢትዮጵያ ከፍተኛ ቦታዎች (ምሳሌያዊ ፎቶ)',
        })}
        eyebrow={t({ en: 'Inquiries', am: 'መገናኛ' })}
        title={t({ en: 'Contact Our Export Desk', am: 'የኤክስፖርት ክፍላችንን ያግኙ' })}
        subtitle={t({
          en: 'Submit a general sourcing, partnership, or documentation inquiry directly to our database-backed buyer desk.',
          am: 'ስለ ቡና አቅርቦት፣ አጋርነት ወይም ሰነዶች ጥያቄዎን ይላኩ።',
        })}
      />

      <Section tone="white" bordered spacing="sm">
        <Breadcrumbs
          items={[
            { label: t({ en: 'Home', am: 'መነሻ' }), to: '/' },
            { label: t({ en: 'Contact', am: 'ያግኙን' }) },
          ]}
        />
      </Section>

      <Section tone="cool" spacing="lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Disclosure Panel */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-border-cool rounded-sm p-6 space-y-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-gold-ink">
                {t({ en: 'Verified Contact Details', am: 'የተረጋገጠ አድራሻ' })}
              </p>
              <h2 className="font-display text-[26px] leading-[1.2] font-medium text-forest">
                {t({ en: 'Pending Owner Confirmation', am: 'የባለቤት ማረጋገጫ በመጠባበቅ ላይ' })}
              </h2>
              <p className="text-[14px] leading-[1.68] text-ink-muted">
                {t({
                  en: 'Official office address, direct telephone lines, export email address, and business hours will be published here once confirmed directly by Moges Yimer Beyene Coffee Exporter.',
                  am: 'ትክክለኛ የቢሮ አድራሻ፣ ስልክ ቁጥር፣ ኢሜይል እና የስራ ሰዓት በባለቤቱ ከተረጋገጠ በኋላ እዚህ ይታተማል።',
                })}
              </p>
            </div>

            <div className="bg-white border border-border-cool rounded-sm p-6 space-y-3">
              <h3 className="font-display text-[22px] font-medium text-forest">
                {t({ en: 'Specialized Inquiry Forms', am: 'ልዩ የጥያቄ ቅጾች' })}
              </h3>
              <p className="text-[13px] text-ink-muted">
                {t({
                  en: 'Looking for green evaluation samples or container quotations?',
                  am: 'የአረንጓዴ ቡና ናሙና ወይም የኮንቴይነር ዋጋ ይፈልጋሉ?',
                })}
              </p>
              <div className="flex flex-col gap-2 pt-1">
                <ButtonLink to="/request-sample" variant="secondary" size="sm">
                  {t({ en: 'Request a Sample', am: 'ናሙና ይጠይቁ' })}
                </ButtonLink>
                <ButtonLink to="/request-quote" variant="secondary" size="sm">
                  {t({ en: 'Bulk Request a Quote (RFQ)', am: 'የጅምላ ዋጋ ይጠይቁ' })}
                </ButtonLink>
              </div>
            </div>
          </aside>

          {/* Form Panel */}
          <div className="lg:col-span-8 bg-white border border-border-cool rounded-sm p-6 md:p-8 space-y-6">
            <SubmissionBoundaryNotice />

            {confirmation ? (
              <div
                role="status"
                aria-live="polite"
                className="border border-emerald-brand/50 bg-emerald-tint rounded-sm p-6 space-y-3"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-brand shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1.5">
                    <p className="font-semibold text-forest text-[15px]">
                      {t({
                        en: 'Inquiry saved successfully',
                        am: 'ጥያቄዎ በተሳካ ሁኔታ ተቀምጧል',
                      })}
                    </p>
                    <p className="text-[14px] text-ink-muted">
                      {t({ en: 'Reference Number:', am: 'የማጣቀሻ ቁጥር፡' })}{' '}
                      <strong className="font-mono text-forest">{confirmation.referenceNumber}</strong>{' '}
                      · {t({ en: 'Status: New', am: 'ሁኔታ፡ አዲስ' })}
                    </p>
                    <p className="text-[13px] text-ink-muted">
                      {t({
                        en: 'Please retain your reference number for follow-up. Automated email confirmations are scheduled for Phase 5.',
                        am: 'ለቀጣይ ክትትል የማጣቀሻ ቁጥርዎን ይያዙ። የኢሜይል ማሳወቂያዎች በምዕራፍ 5 ይነቃሉ።',
                      })}
                    </p>
                  </div>
                </div>
                <Button type="button" variant="secondary" size="sm" onClick={resetForm}>
                  {t({ en: 'Send Another Inquiry', am: 'ሌላ ጥያቄ ይላኩ' })}
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Anti-spam honeypot field — hidden from real users */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.website}
                    onChange={(e) => setValues((v) => ({ ...v, website: e.target.value }))}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <TextInput
                    id="contact-company"
                    label={t({ en: 'Company / Organization', am: 'ኩባንያ / ድርጅት' })}
                    required
                    value={values.companyName}
                    onChange={(e) => setValues((v) => ({ ...v, companyName: e.target.value }))}
                    error={errors.companyName}
                    placeholder={t({ en: 'Your roastery or import company', am: 'የድርጅትዎ ስም' })}
                  />
                  <TextInput
                    id="contact-name"
                    label={t({ en: 'Full Name', am: 'ሙሉ ስም' })}
                    required
                    value={values.contactName}
                    onChange={(e) => setValues((v) => ({ ...v, contactName: e.target.value }))}
                    error={errors.contactName}
                    placeholder={t({ en: 'Your full name', am: 'ሙሉ ስምዎ' })}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <TextInput
                    id="contact-email"
                    type="email"
                    label={t({ en: 'Business Email', am: 'የስራ ኢሜይል' })}
                    required
                    value={values.email}
                    onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
                    error={errors.email}
                    placeholder="buyer@company.com"
                  />
                  <TextInput
                    id="contact-country"
                    label={t({ en: 'Country', am: 'ሀገር' })}
                    value={values.country}
                    onChange={(e) => setValues((v) => ({ ...v, country: e.target.value }))}
                    error={errors.country}
                    placeholder={t({ en: 'Destination country (optional)', am: 'ሀገር (አማራጭ)' })}
                  />
                </div>

                <SelectField
                  id="contact-topic"
                  label={t({ en: 'Inquiry Topic', am: 'የጥያቄ ርዕስ' })}
                  required
                  value={values.topic}
                  onChange={(e) => setValues((v) => ({ ...v, topic: e.target.value }))}
                  error={errors.topic}
                >
                  <option value="general">{t({ en: 'General Inquiry', am: 'አጠቃላይ ጥያቄ' })}</option>
                  <option value="sourcing">{t({ en: 'Coffee Sourcing & Origins', am: 'የቡና አቅርቦት እና መገኛ' })}</option>
                  <option value="partnership">{t({ en: 'Trade Partnership', am: 'የንግድ አጋርነት' })}</option>
                  <option value="documentation">{t({ en: 'Export Documentation', am: 'የኤክስፖርት ሰነዶች' })}</option>
                </SelectField>

                <TextArea
                  id="contact-message"
                  label={t({ en: 'Message', am: 'መልዕክት' })}
                  required
                  value={values.message}
                  onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
                  error={errors.message}
                  placeholder={t({
                    en: 'Share your sourcing context or questions...',
                    am: 'ጥያቄዎን ወይም ፍላጎትዎን እዚህ ይጻፉ...',
                  })}
                />

                {submitError ? (
                  <div
                    role="alert"
                    className="border border-gold-accent/70 bg-surface-cool rounded-sm p-4 flex items-start gap-3 text-[13px] text-ink-muted"
                  >
                    <AlertTriangle className="w-5 h-5 text-gold-ink shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="space-y-1">
                      <p className="font-semibold text-forest">
                        {t({ en: 'Submission not saved', am: 'ጥያቄው አልተቀመጠም' })}
                      </p>
                      <p>{submitError}</p>
                    </div>
                  </div>
                ) : null}

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <Button type="submit" variant="primary" size="md" disabled={submitting}>
                    {submitting
                      ? t({ en: 'Submitting…', am: 'በመላክ ላይ…' })
                      : t({ en: 'Submit Inquiry', am: 'ጥያቄ ይላኩ' })}
                  </Button>
                  <Button type="button" variant="secondary" size="md" onClick={resetForm} disabled={submitting}>
                    {t({ en: 'Clear Form', am: 'ቅጹን አጽዳ' })}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </Section>
    </>
  );
}
