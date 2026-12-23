import { useState, type FormEvent } from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { MEDIA } from '../../config/media';
import { COFFEE_PROFILES } from '../../data/coffeeProfiles';
import { useLanguage } from '../../context/LanguageContext';
import { extractFieldErrors, getSampleRequestSchema } from '../../lib/validation';
import {
  ApiRequestError,
  submitSampleRequest,
  type InquiryCreatedPayload,
} from '../../services/api';
import { Hero } from '../../components/ui/Hero';
import { Section } from '../../components/ui/Section';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { Button } from '../../components/ui/Button';
import { SelectField, TextArea, TextInput } from '../../components/ui/FormField';
import { SubmissionBoundaryNotice } from '../../components/ui/SubmissionBoundaryNotice';
import { PageMeta } from '../../components/ui/PageMeta';

function createSubmissionKey(): string {
  return typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
    ? crypto.randomUUID()
    : `smp-${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;
}

export function RequestSamplePage() {
  const { language, t } = useLanguage();
  const [searchParams] = useSearchParams();
  const preselectedSlug = searchParams.get('profile');
  const initialSelected =
    preselectedSlug && COFFEE_PROFILES.some((p) => p.slug === preselectedSlug)
      ? [preselectedSlug]
      : [];

  const [values, setValues] = useState({
    companyName: '',
    contactName: '',
    email: '',
    country: '',
    city: '',
    businessType: 'roastery',
    selectedProfiles: initialSelected as string[],
    message: '',
    website: '', // anti-spam honeypot
  });
  const [idempotencyKey, setIdempotencyKey] = useState<string>(() => createSubmissionKey());
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<InquiryCreatedPayload | null>(null);

  const toggleProfile = (slug: string) => {
    setValues((prev) => {
      const exists = prev.selectedProfiles.includes(slug);
      return {
        ...prev,
        selectedProfiles: exists
          ? prev.selectedProfiles.filter((item) => item !== slug)
          : [...prev.selectedProfiles, slug],
      };
    });
  };

  const resetForm = () => {
    setValues({
      companyName: '',
      contactName: '',
      email: '',
      country: '',
      city: '',
      businessType: 'roastery',
      selectedProfiles: [],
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

    const result = getSampleRequestSchema(language).safeParse(values);
    if (!result.success) {
      setErrors(extractFieldErrors(result.error));
      setConfirmation(null);
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      const response = await submitSampleRequest({
        ...result.data,
        idempotencyKey,
        website: values.website,
      });
      setConfirmation(response);
      setIdempotencyKey(createSubmissionKey());
    } catch (err) {
      setConfirmation(null);
      if (err instanceof ApiRequestError) {
        if (err.fieldErrors) setErrors(err.fieldErrors);
        setSubmitError(err.message);
      } else {
        setSubmitError(
          t({
            en: 'Unable to submit your sample request right now. Please try again later.',
            am: 'የናሙና ጥያቄዎን አሁን መላክ አልተቻለም። እባክዎ ቆይተው እንደገና ይሞክሩ።',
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
        title={t({ en: 'Request a Sample', am: 'ናሙና ይጠይቁ' })}
        description={t({
          en: 'Validated green coffee sample request form for Ethiopian specialty roasters and importers.',
          am: 'ለዓለም አቀፍ ቡና ቆዪዎች የተዘጋጀ የአረንጓዴ ቡና ናሙና መጠየቂያ ቅጽ።',
        })}
      />

      <Hero
        variant="compact"
        image={MEDIA.cuppingLab}
        imageAlt={t({
          en: 'Illustrative photograph of coffee cupping sample table',
          am: 'የቡና ናሙና ምርመራ ጠረጴዛ (ምሳሌያዊ ፎቶ)',
        })}
        eyebrow={t({ en: 'Buyer Desk', am: 'የገዢዎች ክፍል' })}
        title={t({ en: 'Request a Green Coffee Sample', am: 'አረንጓዴ ቡና ናሙና ይጠይቁ' })}
        subtitle={t({
          en: 'Select Ethiopian regional reference profiles you wish to evaluate during active offer periods.',
          am: 'ለጣዕም ምርመራ የሚፈልጉትን የኢትዮጵያ የቡና መገለጫዎች ይምረጡ።',
        })}
      />

      <Section tone="white" bordered spacing="sm">
        <Breadcrumbs
          items={[
            { label: t({ en: 'Home', am: 'መነሻ' }), to: '/' },
            { label: t({ en: 'Buyer Center', am: 'የገዢዎች ማዕከል' }), to: '/buyer-center' },
            { label: t({ en: 'Request a Sample', am: 'ናሙና ይጠይቁ' }) },
          ]}
        />
      </Section>

      <Section tone="cool" spacing="lg">
        <div className="max-w-4xl mx-auto bg-white border border-border-cool rounded-sm p-6 md:p-8 space-y-6">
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
                    {t({ en: 'Sample request saved successfully', am: 'የናሙና ጥያቄዎ በተሳካ ሁኔታ ተቀምጧል' })}
                  </p>
                  <p className="text-[14px] text-ink-muted">
                    {t({ en: 'Reference Number:', am: 'የማጣቀሻ ቁጥር፡' })}{' '}
                    <strong className="font-mono text-forest">{confirmation.referenceNumber}</strong>{' '}
                    · {t({ en: 'Status: New', am: 'ሁኔታ፡ አዲስ' })}
                  </p>
                  <p className="text-[13px] text-ink-muted">
                    {t({
                      en: 'Keep this reference number for follow-up. Automated email notifications will be added in Phase 5.',
                      am: 'ለቀጣይ ክትትል ይህን ቁጥር ይያዙ። የኢሜይል ማሳወቂያዎች በምዕራፍ 5 ይካተታሉ።',
                    })}
                  </p>
                </div>
              </div>
              <Button type="button" variant="secondary" size="sm" onClick={resetForm}>
                {t({ en: 'Submit Another Request', am: 'ሌላ ጥያቄ ይላኩ' })}
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {/* Anti-spam honeypot field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="sample-website">Website</label>
                <input
                  id="sample-website"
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
                  id="sample-company"
                  label={t({ en: 'Company / Roastery Name', am: 'የኩባንያ / ቆዪ ስም' })}
                  required
                  value={values.companyName}
                  onChange={(e) => setValues((v) => ({ ...v, companyName: e.target.value }))}
                  error={errors.companyName}
                />
                <TextInput
                  id="sample-name"
                  label={t({ en: 'Contact Person', am: 'የግንኙነት ሰው' })}
                  required
                  value={values.contactName}
                  onChange={(e) => setValues((v) => ({ ...v, contactName: e.target.value }))}
                  error={errors.contactName}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <TextInput
                  id="sample-email"
                  type="email"
                  label={t({ en: 'Business Email', am: 'የስራ ኢሜይል' })}
                  required
                  value={values.email}
                  onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
                  error={errors.email}
                  placeholder="buyer@roastery.com"
                />
                <SelectField
                  id="sample-business-type"
                  label={t({ en: 'Business Type', am: 'የስራ ዘርፍ' })}
                  required
                  value={values.businessType}
                  onChange={(e) => setValues((v) => ({ ...v, businessType: e.target.value }))}
                  error={errors.businessType}
                >
                  <option value="roastery">{t({ en: 'Specialty Roastery', am: 'የልዩ ቡና ቆዪ' })}</option>
                  <option value="importer">{t({ en: 'Green Coffee Importer', am: 'አረንጓዴ ቡና አስመጪ' })}</option>
                  <option value="distributor">{t({ en: 'Wholesaler / Distributor', am: 'ጅምላ አከፋፋይ' })}</option>
                  <option value="lab">{t({ en: 'Quality / Cupping Lab', am: 'የጥራት ምርመራ ላቦራቶሪ' })}</option>
                </SelectField>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <TextInput
                  id="sample-country"
                  label={t({ en: 'Destination Country', am: 'የመድረሻ ሀገር' })}
                  required
                  value={values.country}
                  onChange={(e) => setValues((v) => ({ ...v, country: e.target.value }))}
                  error={errors.country}
                />
                <TextInput
                  id="sample-city"
                  label={t({ en: 'City / Courier Hub', am: 'ከተማ' })}
                  value={values.city}
                  onChange={(e) => setValues((v) => ({ ...v, city: e.target.value }))}
                  error={errors.city}
                />
              </div>

              <fieldset className="space-y-3">
                <legend className="text-[13px] font-semibold text-forest">
                  {t({ en: 'Reference Profiles of Interest', am: 'የሚፈለጉ የቡና መገለጫዎች' })}{' '}
                  <span className="text-emerald-brand">*</span>
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {COFFEE_PROFILES.map((profile) => {
                    const checked = values.selectedProfiles.includes(profile.slug);
                    return (
                      <label
                        key={profile.id}
                        className={`flex items-start gap-3 p-3.5 rounded-sm border cursor-pointer transition-colors ${
                          checked
                            ? 'bg-emerald-tint border-emerald-brand'
                            : 'bg-surface-cool border-border-cool hover:border-border-strong'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleProfile(profile.slug)}
                          className="mt-1 accent-emerald-brand w-4 h-4 shrink-0"
                        />
                        <span className="space-y-0.5">
                          <span className="block text-[14px] font-semibold text-forest">
                            {t(profile.shortTitle)}
                          </span>
                          <span className="block text-[12px] text-ink-muted">
                            {t(profile.regionName)} · {t(profile.processLabel)}
                          </span>
                        </span>
                      </label>
                    );
                  })}
                </div>
                {errors.selectedProfiles ? (
                  <p role="alert" className="text-[12px] font-medium text-[#B42318]">
                    {errors.selectedProfiles}
                  </p>
                ) : null}
              </fieldset>

              <TextArea
                id="sample-message"
                label={t({ en: 'Roasting Goals & Courier Notes', am: 'የቆይታ ፍላጎት እና የማድረሻ ማስታወሻ' })}
                required
                value={values.message}
                onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
                error={errors.message}
                placeholder={t({
                  en: 'Describe intended roast style, sample size preference, or courier notes...',
                  am: 'የሚፈልጉትን የቆይታ ዓይነት እና ማስታወሻ ያካትቱ...',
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
                      {t({ en: 'Sample request not saved', am: 'የናሙና ጥያቄው አልተቀመጠም' })}
                    </p>
                    <p>{submitError}</p>
                  </div>
                </div>
              ) : null}

              <div className="pt-2 flex flex-wrap gap-3">
                <Button type="submit" variant="emerald" size="md" disabled={submitting}>
                  {submitting
                    ? t({ en: 'Submitting…', am: 'በመላክ ላይ…' })
                    : t({ en: 'Submit Sample Request', am: 'የናሙና ጥያቄ ይላኩ' })}
                </Button>
                <Button type="button" variant="secondary" size="md" onClick={resetForm} disabled={submitting}>
                  {t({ en: 'Clear Form', am: 'ቅጹን አጽዳ' })}
                </Button>
              </div>
            </form>
          )}
        </div>
      </Section>
    </>
  );
}
