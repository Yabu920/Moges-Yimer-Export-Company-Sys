import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import type { ArticlePreview } from '../../types/content';
import { SafeImage } from '../ui/SafeImage';

interface ArticleCardProps {
  article: ArticlePreview;
}

export function ArticleCard({ article }: ArticleCardProps) {
  const { t } = useLanguage();

  return (
    <article className="bg-white border border-border-cool rounded-sm overflow-hidden flex flex-col justify-between h-full transition-colors duration-150 hover:border-border-strong group">
      <div>
        {article.image ? (
          <div className="aspect-[16/10] w-full overflow-hidden border-b border-border-cool bg-surface-cool">
            <SafeImage
              src={article.image}
              alt={article.imageAlt ? t(article.imageAlt) : t(article.title)}
              className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
            />
          </div>
        ) : null}

        <div className="p-6 space-y-3">
          <div className="flex items-center gap-2 text-[12px] text-ink-muted">
            <span className="font-semibold text-emerald-brand">{t(article.category)}</span>
            <span aria-hidden="true">·</span>
            <span>{t(article.readTime)}</span>
          </div>
          <h3 className="font-display text-[25px] leading-[1.2] font-medium text-forest">
            {t(article.title)}
          </h3>
          <p className="text-[14px] leading-[1.65] text-ink-muted">{t(article.excerpt)}</p>
        </div>
      </div>

      <div className="px-6 pb-6 pt-0">
        <Link
          to={`/resources/journal/${article.slug}`}
          className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-forest hover:text-emerald-brand transition-colors"
        >
          <span>{t({ en: 'Read in Journal', am: 'በመጽሔት ያንብቡ' })}</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
