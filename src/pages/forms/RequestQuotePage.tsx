import { useState, type FormEvent } from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { MEDIA } from '../../config/media';
import { COFFEE_PROFILES } from '../../data/coffeeProfiles';
import { useLanguage } from '../../context/LanguageContext';
import { extractFieldErrors, getBulkRfqSchema } from '../../lib/validation';
import {
  ApiRequestError,
  submitBulkQuoteRequest,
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
    : `rfq-${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;
}

export function RequestQuotePage() {
  const { language, t } = useLanguage();
  const [searchParams] = useSearchParams();
  const preselectedSlug = searchParams.get('profile');
  const initialProfile =
    preselectedSlug && COFFEE_PROFILES.some((p) => p.slug === preselectedSlug)
      ? preselectedSlug
      : COFFEE_PROFILES[0].slug;

  const [values, setValues] = useState({
    companyName: '',
    contactName: '',
    email: '',
    country: '',
    coffeeProfile: initialProfile,
    processPreference: 'washed',
    volumeRange: 'lcl',
    incoterm: 'FOB Djibouti',
    packaging: '60kg-jute-liner',
    targetWindow: '',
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
      coffeeProfile: COFFEE_PROFILES[0].slug,
      processPreference: 'washed',
      volumeRange: 'lcl',
      incoterm: 'FOB Djibouti',
      packaging: '60kg-jute-liner',
      targetWindow: '',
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

    const result = getBulkRfqSchema(language).safeParse(values);
    if (!result.success) {
      setErrors(extractFieldErrors(result.error));
      setConfirmation(null);
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      const response = await submitBulkQuoteRequest({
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
            en: 'Unable to submit your quotation request right now. Please try again later.',
            am: 'የዋጋ ጥያቄዎን አሁን መላክ አልተቻለም። እባክዎ ቆይተው እንደገና ይሞክሩ።',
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
        title={t({ en: 'Bulk Request a Quote (RFQ)', am: 'የጅምላ ዋጋ ጥያቄ (RFQ)' })}
        description={t({
          en: 'Validated bulk export quotation (RFQ) form for international green coffee importers and wholesalers.',
          am: 'ለዓለም አቀፍ የአረንጓዴ ቡና አስመጪዎች የተዘጋጀ የጅምላ ዋጋ መጠየቂያ (RFQ) ቅጽ።',
        })}
      />

      <Hero
        variant="compact"
        image={MEDIA.juteWarehouse}
        imageAlt={t({
          en: 'Illustrative photograph of stacked coffee export sacks in warehouse',
          am: 'በመጋዘን የተደረደሩ የኤክስፖርት ቡና ጆንያዎች (ምሳሌያዊ ፎቶ)',
        })}
        eyebrow={t({ en: 'Commercial Desk', am: 'የንግድ ክፍል' })}
        title={t({ en: 'Request a Bulk Export Quote (RFQ)', am: 'የጅምላ ኤክስፖርት ዋጋ ይጠይቁ' })}
        subtitle={t({
          en: 'Outline your target region, processing preference, volume, packaging, and preferred Incoterms.',
          am: 'የሚፈልጉትን ክልል፣ አዘገጃጀት፣ መጠን፣ ማሸጊያ እና የጭነት ውል ያስቀምጡ።',
        })}
      />

      <Section tone="white" bordered spacing="sm">
        <Breadcrumbs
          items={[
            { label: t({ en: 'Home', am: 'መነሻ' }), to: '/' },
            { label: t({ en: 'Buyer Center', am: 'የገዢዎች ማዕከል' }), to: '/buyer-center' },
            { label: t({ en: 'Request a Quote', am: 'ዋጋ ይጠይቁ' }) },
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
                    {t({ en: 'Quotation request saved successfully', am: 'የዋጋ ጥያቄዎ በተሳካ ሁኔታ ተቀምጧል' })}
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
                {t({ en: 'Submit Another RFQ', am: 'ሌላ ጥያቄ ይላኩ' })}
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Anti-spam honeypot field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="rfq-website">Website</label>
                <input
                  id="rfq-website"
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
                  id="rfq-company"
                  label={t({ en: 'Company Name', am: 'የኩባንያ ስም' })}
                  required
                  value={values.companyName}
                  onChange={(e) => setValues((v) => ({ ...v, companyName: e.target.value }))}
                  error={errors.companyName}
                />
                <TextInput
                  id="rfq-name"
                  label={t({ en: 'Full Name', am: 'ሙሉ ስም' })}
                  required
                  value={values.contactName}
                  onChange={(e) => setValues((v) => ({ ...v, contactName: e.target.value }))}
                  error={errors.contactName}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <TextInput
                  id="rfq-email"
                  type="email"
                  label={t({ en: 'Business Email', am: 'የስራ ኢሜይል' })}
                  required
                  value={values.email}
                  onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
                  error={errors.email}
                  placeholder="sourcing@company.com"
                />
                <TextInput
                  id="rfq-country"
                  label={t({ en: 'Destination Country / Port', am: 'የመድረሻ ሀገር / ወደብ' })}
                  required
                  value={values.country}
                  onChange={(e) => setValues((v) => ({ ...v, country: e.target.value }))}
                  error={errors.country}
                  placeholder={t({ en: 'e.g., Germany / Hamburg', am: 'ለምሳሌ፡ ጀርመን / ሃምቡርግ' })}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <SelectField
                  id="rfq-profile"
                  label={t({ en: 'Reference Coffee Profile', am: 'የቡና መገለጫ' })}
                  required
                  value={values.coffeeProfile}
                  onChange={(e) => setValues((v) => ({ ...v, coffeeProfile: e.target.value }))}
                  error={errors.coffeeProfile}
                >
                  {COFFEE_PROFILES.map((profile) => (
                    <option key={profile.id} value={profile.slug}>
                      {t(profile.title)}
                    </option>
                  ))}
                  <option value="custom-brief">
                    {t({ en: 'Custom Sourcing Brief', am: 'ልዩ የግዥ መግለጫ' })}
                  </option>
                </SelectField>

                <SelectField
                  id="rfq-process"
                  label={t({ en: 'Processing Preference', am: 'የአዘገጃጀት ምርጫ' })}
                  required
                  value={values.processPreference}
                  onChange={(e) => setValues((v) => ({ ...v, processPreference: e.target.value }))}
                  error={errors.processPreference}
                >
                  <option value="washed">{t({ en: 'Washed', am: 'የታጠበ' })}</option>
                  <option value="natural">{t({ en: 'Sun-Dried Natural', am: 'ተፈጥሯዊ' })}</option>
                  <option value="flexible">{t({ en: 'Open to Both', am: 'ሁለቱም' })}</option>
                </SelectField>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <SelectField
                  id="rfq-volume"
                  label={t({ en: 'Estimated Volume', am: 'ግምታዊ መጠን' })}
                  required
                  value={values.volumeRange}
                  onChange={(e) => setValues((v) => ({ ...v, volumeRange: e.target.value }))}
                  error={errors.volumeRange}
                >
                  <option value="lcl">{t({ en: 'Consolidated (LCL)', am: 'አነስተኛ ጭነት (LCL)' })}</option>
                  <option value="1-fcl">{t({ en: '1 × 20ft Container (FCL)', am: '1 × 20 ጫማ ኮንቴይነር' })}</option>
                  <option value="multi-fcl">{t({ en: 'Multiple Containers', am: 'በርካታ ኮንቴይነሮች' })}</option>
                  <option value="tbd">{t({ en: 'To Be Discussed', am: 'በውይይት የሚወሰን' })}</option>
                </SelectField>

                <SelectField
                  id="rfq-incoterm"
                  label={t({ en: 'Preferred Incoterm', am: 'የጭነት ውል' })}
                  required
                  value={values.incoterm}
                  onChange={(e) => setValues((v) => ({ ...v, incoterm: e.target.value }))}
                  error={errors.incoterm}
                >
                  <option value="FOB Djibouti">FOB Djibouti</option>
                  <option value="CIF Destination Port">CIF Destination Port</option>
                  <option value="CFR Destination Port">CFR Destination Port</option>
                </SelectField>

                <SelectField
                  id="rfq-packaging"
                  label={t({ en: 'Packaging Format', am: 'የማሸጊያ ዓይነት' })}
                  required
                  value={values.packaging}
                  onChange={(e) => setValues((v) => ({ ...v, packaging: e.target.value }))}
                  error={errors.packaging}
                >
                  <option value="60kg-jute-liner">
                    {t({ en: '60 kg Jute + Hermetic Liner', am: '60 ኪ.ግ ጆንያ + መከላከያ' })}
                  </option>
                  <option value="60kg-jute">{t({ en: '60 kg Standard Jute', am: 'መደበኛ 60 ኪ.ግ ጆንያ' })}</option>
                  <option value="custom">{t({ en: 'Cartons / Vacuum (Discuss)', am: 'ካርቶን / ቫክዩም' })}</option>
                </SelectField>
              </div>

              <TextInput
                id="rfq-window"
                label={t({ en: 'Target Shipment Window', am: 'የሚፈለገው የጭነት ጊዜ' })}
                value={values.targetWindow}
                onChange={(e) => setValues((v) => ({ ...v, targetWindow: e.target.value }))}
                error={errors.targetWindow}
                placeholder={t({ en: 'Optional, e.g. Q2 2027', am: 'አማራጭ' })}
              />

              <TextArea
                id="rfq-message"
                label={t({ en: 'Quality & Logistics Requirements', am: 'የጥራት እና የጭነት መስፈርቶች' })}
                required
                value={values.message}
                onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
                error={errors.message}
                placeholder={t({
                  en: 'Specify sensory priorities, import compliance documents needed, or scheduling details...',
                  am: 'የጥራት እና የሰነድ መስፈርቶችዎን እዚህ ይግለጹ...',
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
                      {t({ en: 'Quotation request not saved', am: 'የዋጋ ጥያቄው አልተቀመጠም' })}
                    </p>
                    <p>{submitError}</p>
                  </div>
                </div>
              ) : null}

              <div className="pt-2 flex flex-wrap gap-3">
                <Button type="submit" variant="emerald" size="md" disabled={submitting}>
                  {submitting
                    ? t({ en: 'Submitting…', am: 'በመላክ ላይ…' })
                    : t({ en: 'Submit Quotation Request', am: 'የዋጋ ጥያቄ ይላኩ' })}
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
