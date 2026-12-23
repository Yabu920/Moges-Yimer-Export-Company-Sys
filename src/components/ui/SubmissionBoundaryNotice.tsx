import { useEffect, useState } from 'react';
import { Info } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { fetchSystemStatus } from '../../services/api';

// Dynamically checks backend persistence readiness.
// Only displayed when PostgreSQL is NOT connected yet; hidden automatically once real persistence is verified.
export function SubmissionBoundaryNotice() {
  const { t } = useLanguage();
  const [persistenceReady, setPersistenceReady] = useState<boolean | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetchSystemStatus(controller.signal)
      .then((status) => setPersistenceReady(status.inquiries.persistenceReady))
      .catch(() => setPersistenceReady(null));
    return () => controller.abort();
  }, []);

  if (persistenceReady === true) {
    return null;
  }

  return (
    <div
      role="note"
      className="border border-border-cool bg-surface-cool rounded-sm p-5 flex items-start gap-3"
    >
      <Info className="w-5 h-5 text-gold-ink shrink-0 mt-0.5" aria-hidden="true" />
      <div className="space-y-1 text-[13px] leading-[1.6] text-ink-muted">
        <p className="font-semibold text-forest">
          {t({
            en: 'Database Connection Required for Saving Submissions',
            am: 'መረጃ ለማስቀመጥ የዳታቤዝ ግንኙነት ያስፈልጋል',
          })}
        </p>
        <p>
          {t({
            en: 'This form submits directly to our PostgreSQL backend endpoint. Until DATABASE_URL is configured and migrations are applied, the server will return a temporary unavailable notice and will not save or simulate submissions. Email notifications are planned for Phase 5.',
            am: 'ይህ ቅጽ በቀጥታ ወደ PostgreSQL ዳታቤዝ ይልካል። DATABASE_URL እስኪዋቀር እና ዳታቤዝ እስኪገናኝ ድረስ ሰርቨሩ ምንም መረጃ አያስቀምጥም ወይም አያስመስልም።',
          })}
        </p>
      </div>
    </div>
  );
}
