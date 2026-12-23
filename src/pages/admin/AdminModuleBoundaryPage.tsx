import { Layers } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { PageMeta } from '../../components/ui/PageMeta';

function formatSegment(value: string | undefined): string {
  if (!value) return 'Module';
  return value
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export function AdminModuleBoundaryPage() {
  const { group, item } = useParams();
  const groupLabel = formatSegment(group);
  const itemLabel = formatSegment(item);

  return (
    <div className="max-w-2xl space-y-6">
      <PageMeta title={`${itemLabel} — Admin`} description={`${itemLabel} CMS module placeholder for Phase 4.`} />

      <div className="border-b border-border-cool pb-4 space-y-1">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-emerald-brand">
          {groupLabel}
        </p>
        <h1 className="font-display text-[30px] font-medium text-forest">{itemLabel}</h1>
      </div>

      <div className="bg-white border border-border-cool rounded-sm p-8 space-y-4">
        <div className="w-10 h-10 rounded-sm bg-surface-cool border border-border-cool flex items-center justify-center">
          <Layers className="w-5 h-5 text-emerald-brand" aria-hidden="true" />
        </div>
        <h2 className="font-display text-[24px] font-medium text-forest">
          Scheduled for Phase 4 CMS Development
        </h2>
        <p className="text-[14px] leading-[1.68] text-ink-muted">
          The relational PostgreSQL database schema and backend permission boundaries for{' '}
          <strong className="text-forest">{itemLabel}</strong> are prepared in Phase 3. Full
          create, edit, publish, archive, and media management interfaces will be implemented in
          Phase 4.
        </p>
        <div className="pt-2">
          <Link
            to="/admin"
            className="text-[13px] font-semibold text-emerald-brand hover:underline"
          >
            ← Back to Overview Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
