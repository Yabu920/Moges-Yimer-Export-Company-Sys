import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  tone?: 'light' | 'dark';
}

export function Breadcrumbs({ items, tone = 'light' }: BreadcrumbsProps) {
  const textColor = tone === 'dark' ? 'text-ink-on-dark' : 'text-ink-muted';
  const activeColor = tone === 'dark' ? 'text-white' : 'text-forest';
  const hoverColor = tone === 'dark' ? 'hover:text-white' : 'hover:text-emerald-brand';

  return (
    <nav aria-label="Breadcrumb" className={`flex flex-wrap items-center gap-1.5 text-[13px] ${textColor}`}>
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <Fragment key={`${item.label}-${index}`}>
            {index > 0 ? (
              <ChevronRight className="w-3.5 h-3.5 opacity-60 shrink-0" aria-hidden="true" />
            ) : null}
            {item.to && !isLast ? (
              <Link to={item.to} className={`transition-colors ${hoverColor}`}>
                {item.label}
              </Link>
            ) : (
              <span aria-current={isLast ? 'page' : undefined} className={isLast ? `font-medium ${activeColor}` : ''}>
                {item.label}
              </span>
            )}
          </Fragment>
        );
      })}
    </nav>
  );
}
