import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { JOURNAL_ARTICLES } from '../../data/articles';
import { useLanguage } from '../../context/LanguageContext';
import { Section } from '../../components/ui/Section';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { SafeImage } from '../../components/ui/SafeImage';
import { ButtonLink } from '../../components/ui/Button';
import { EmptyState } from '../../components/ui/FeedbackStates';
import { IllustrativeMediaNote } from '../../components/ui/IllustrativeMediaNote';
import { PageMeta } from '../../components/ui/PageMeta';

export function JournalDetailPage() {
  const { slug } = useParams();
  const { t } = useLanguage();

  const article = JOURNAL_ARTICLES.find((item) => item.slug === slug);

  if (!article) {
    return (
      <Section tone="cool" spacing="lg" className="pt-32 md:pt-40 min-h-[70vh]">
        <PageMeta
          title={t({ en: 'Article Not Found', am: 'ጽሁፉ አልተገኘም' })}
          description={t({ en: 'Requested journal guide was not found.', am: 'የጠየቁት ጽሁፍ አልተገኘም።' })}
        />
        <EmptyState
          title={t({ en: 'Article not found', am: 'ጽሁፉ አልተገኘም' })}
          description={t({
            en: 'This article link does not match a published guide in the Journal.',
            am: 'ይህ ጽሁፍ በመጽሔቱ ውስጥ አልተገኘም።',
          })}
          action={
            <ButtonLink to="/resources/journal" variant="primary" size="sm">
              {t({ en: 'Back to Journal', am: 'ወደ መጽሔት ተመለስ' })}
            </ButtonLink>
          }
        />
      </Section>
    );
  }

  const related = JOURNAL_ARTICLES.filter((item) => item.slug !== article.slug).slice(0, 2);

  return (
    <>
      <PageMeta title={t(article.title)} description={t(article.excerpt)} />

      <Section tone="white" bordered spacing="lg" className="pt-28 md:pt-32">
        <article className="max-w-3xl mx-auto space-y-8">
          <Breadcrumbs
            items={[
              { label: t({ en: 'Home', am: 'መነሻ' }), to: '/' },
              { label: t({ en: 'Journal', am: 'መጽሔት' }), to: '/resources/journal' },
              { label: t(article.categoryLabel) },
            ]}
          />

          <header className="space-y-4">
            <div className="flex items-center gap-2 text-[12px] text-ink-muted">
              <span className="font-semibold text-emerald-brand uppercase tracking-[0.08em]">
                {t(article.categoryLabel)}
              </span>
              <span aria-hidden="true">·</span>
              <span>{t(article.readTime)}</span>
            </div>
            <h1 className="font-display text-[36px] md:text-[50px] leading-[1.1] font-medium text-forest">
              {t(article.title)}
            </h1>
            <p className="text-[17px] leading-[1.65] text-ink-muted">{t(article.excerpt)}</p>
          </header>

          <div className="space-y-3">
            <div className="border border-border-cool rounded-sm overflow-hidden">
              <SafeImage
                src={article.image}
                alt={t(article.imageAlt)}
                loading="eager"
                className="w-full aspect-[16/10] object-cover"
              />
            </div>
            <IllustrativeMediaNote />
          </div>

          <div className="space-y-8 pt-2">
            {article.sections.map((section) => (
              <section key={section.heading.en} className="space-y-3">
                <h2 className="font-display text-[28px] leading-[1.2] font-medium text-forest">
                  {t(section.heading)}
                </h2>
                <p className="text-[16px] leading-[1.78] text-ink-muted">{t(section.body)}</p>
              </section>
            ))}
          </div>

          <div className="pt-6 border-t border-border-cool flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/resources/journal"
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-ink-muted hover:text-forest transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{t({ en: 'All Journal Guides', am: 'ሁሉም ጽሁፎች' })}</span>
            </Link>
            <ButtonLink to="/request-sample" variant="emerald" size="sm">
              {t({ en: 'Request a Sample', am: 'ናሙና ይጠይቁ' })}
            </ButtonLink>
          </div>
        </article>
      </Section>

      {/* Related Guides */}
      <Section tone="cool" spacing="lg">
        <div className="max-w-3xl mx-auto space-y-6">
          <h2 className="font-display text-[28px] font-medium text-forest">
            {t({ en: 'Continue Reading', am: 'ተጨማሪ ያንብቡ' })}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {related.map((item) => (
              <Link
                key={item.id}
                to={`/resources/journal/${item.slug}`}
                className="bg-white border border-border-cool rounded-sm p-6 hover:border-emerald-brand transition-colors flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-emerald-brand">
                    {t(item.categoryLabel)}
                  </p>
                  <h3 className="font-display text-[22px] leading-[1.22] font-medium text-forest">
                    {t(item.title)}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-forest">
                  <span>{t({ en: 'Read guide', am: 'ያንብቡ' })}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
