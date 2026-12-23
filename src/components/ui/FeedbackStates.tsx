import type { ReactNode } from 'react';
import { AlertCircle, Inbox, Loader2 } from 'lucide-react';
import { Button } from './Button';

export function LoadingState({ label = 'Loading content...' }: { label?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center justify-center gap-3 py-12 px-6 border border-border-cool rounded-sm bg-surface-cool text-ink-muted"
    >
      <Loader2 className="w-6 h-6 text-emerald-brand animate-spin" aria-hidden="true" />
      <p className="text-[14px] font-medium">{label}</p>
    </div>
  );
}

interface ErrorStateProps {
  title?: string;
  description: string;
  onRetry?: () => void;
  retryLabel?: string;
}

export function ErrorState({
  title = 'Unable to load content',
  description,
  onRetry,
  retryLabel = 'Try again',
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className="flex flex-col items-start gap-3 p-6 border border-[#F2C7C4] rounded-sm bg-[#FEF6F5] text-ink"
    >
      <div className="flex items-center gap-2 text-[#B42318]">
        <AlertCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
        <h3 className="text-[15px] font-semibold">{title}</h3>
      </div>
      <p className="text-[14px] text-ink-muted">{description}</p>
      {onRetry ? (
        <Button variant="secondary" size="sm" onClick={onRetry}>
          {retryLabel}
        </Button>
      ) : null}
    </div>
  );
}

interface EmptyStateProps {
  title: string;
  description: string;
  action?: ReactNode;
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center text-center gap-3 py-12 px-6 border border-border-cool rounded-sm bg-surface-cool">
      <Inbox className="w-7 h-7 text-ink-muted" aria-hidden="true" />
      <h3 className="font-display text-[24px] font-medium text-forest">{title}</h3>
      <p className="text-[14px] text-ink-muted max-w-md">{description}</p>
      {action ? <div className="pt-2">{action}</div> : null}
    </div>
  );
}
