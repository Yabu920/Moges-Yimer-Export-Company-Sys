import { useEffect, useState } from 'react';
import { Coffee, FileText, Image as ImageIcon, Inbox, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  ApiRequestError,
  fetchAdminDashboardSummary,
  type AdminDashboardSummary,
} from '../../services/api';
import { PageMeta } from '../../components/ui/PageMeta';

export function AdminDashboardPage() {
  const { user, hasPermission } = useAuth();
  const [summary, setSummary] = useState<AdminDashboardSummary | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    fetchAdminDashboardSummary(controller.signal)
      .then((data) => {
        setSummary(data);
        setError(null);
      })
      .catch((err) => {
        if (controller.signal.aborted) return;
        setError(err instanceof ApiRequestError ? err.message : 'Unable to load dashboard summary.');
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, []);

  return (
    <div className="space-y-8">
      <PageMeta title="Admin Overview" description="Authenticated admin overview dashboard." />

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border-cool pb-5">
        <div className="space-y-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-emerald-brand">
            Overview
          </p>
          <h1 className="font-display text-[32px] leading-[1.15] font-medium text-forest">
            Welcome, {user?.fullName}
          </h1>
          <p className="text-[14px] text-ink-muted">
            Authenticated database summary for your role ({user?.role.name}).
          </p>
        </div>

        <Link
          to="/admin/account"
          className="inline-flex items-center gap-2 text-[13px] font-semibold text-forest hover:text-emerald-brand border border-border-cool bg-white px-4 py-2 rounded-sm"
        >
          <ShieldCheck className="w-4 h-4 text-emerald-brand" aria-hidden="true" />
          Account Security
        </Link>
      </div>

      {error ? (
        <div
          role="alert"
          className="border border-[#B42318]/40 bg-[#FEF3F2] rounded-sm p-4 text-[13px] text-[#B42318]"
        >
          {error}
        </div>
      ) : null}

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="bg-white border border-border-cool rounded-sm p-6 h-28 animate-pulse" />
          ))}
        </div>
      ) : summary ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <div className="bg-white border border-border-cool rounded-sm p-5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-semibold text-ink-muted">Coffee Products</span>
                <Coffee className="w-4 h-4 text-emerald-brand" aria-hidden="true" />
              </div>
              <p className="font-display text-[34px] leading-none font-medium text-forest tabular-nums">
                {summary.catalog.coffeeProducts}
              </p>
              <p className="text-[12px] text-ink-muted">
                {summary.catalog.coffeeOrigins} origins in database
              </p>
            </div>

            <div className="bg-white border border-border-cool rounded-sm p-5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-semibold text-ink-muted">Journal & FAQ</span>
                <FileText className="w-4 h-4 text-emerald-brand" aria-hidden="true" />
              </div>
              <p className="font-display text-[34px] leading-none font-medium text-forest tabular-nums">
                {summary.catalog.journalArticles}
              </p>
              <p className="text-[12px] text-ink-muted">
                {summary.catalog.faqEntries} FAQ entries
              </p>
            </div>

            <div className="bg-white border border-border-cool rounded-sm p-5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-semibold text-ink-muted">Media Assets</span>
                <ImageIcon className="w-4 h-4 text-emerald-brand" aria-hidden="true" />
              </div>
              <p className="font-display text-[34px] leading-none font-medium text-forest tabular-nums">
                {summary.catalog.mediaAssets}
              </p>
              <p className="text-[12px] text-ink-muted">Library records</p>
            </div>

            {summary.inquiries ? (
              <div className="bg-white border border-border-cool rounded-sm p-5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-semibold text-ink-muted">Open Inquiries</span>
                  <Inbox className="w-4 h-4 text-emerald-brand" aria-hidden="true" />
                </div>
                <p className="font-display text-[34px] leading-none font-medium text-forest tabular-nums">
                  {summary.inquiries.totalOpen}
                </p>
                <p className="text-[12px] text-ink-muted">
                  New: {summary.inquiries.newSamples} samples · {summary.inquiries.newQuotes} RFQs ·{' '}
                  {summary.inquiries.newContacts} contacts
                </p>
              </div>
            ) : (
              <div className="bg-white border border-border-cool rounded-sm p-5 space-y-2">
                <span className="text-[12px] font-semibold text-ink-muted">Access Level</span>
                <p className="text-[16px] font-semibold text-forest pt-1">{user?.role.name}</p>
                <p className="text-[12px] text-ink-muted">
                  Buyer inquiries and security logs require Super Admin access.
                </p>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white border border-border-cool rounded-sm p-6 space-y-3">
              <h2 className="font-display text-[24px] font-medium text-forest">
                Phase 3 Foundation Status
              </h2>
              <p className="text-[14px] leading-[1.65] text-ink-muted">
                Authentication, persistent server-side sessions, role-based access control, audit
                logging, and public buyer form persistence are wired directly to PostgreSQL through
                Prisma ORM.
              </p>
              <p className="text-[13px] text-ink-muted">
                Full CMS editing workflows for website pages, coffee lots, articles, FAQs, media
                uploads, and buyer status management will be implemented in Phase 4. Email
                notification delivery is deferred to Phase 5.
              </p>
            </div>

            <div className="bg-white border border-border-cool rounded-sm p-6 space-y-4">
              <h2 className="font-display text-[24px] font-medium text-forest">
                Granted Permissions
              </h2>
              <div className="flex flex-wrap gap-2">
                {user?.permissions.map((perm) => (
                  <span
                    key={perm}
                    className="text-[12px] font-mono text-forest bg-surface-cool border border-border-cool rounded-sm px-2.5 py-1"
                  >
                    {perm}
                  </span>
                ))}
              </div>
              {hasPermission('users:read') ? (
                <div className="pt-2">
                  <Link
                    to="/admin/settings/security"
                    className="text-[13px] font-semibold text-emerald-brand hover:underline"
                  >
                    Open Security, Users & Audit Logs →
                  </Link>
                </div>
              ) : null}
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}
