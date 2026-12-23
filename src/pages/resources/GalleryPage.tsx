import { useMemo, useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { MEDIA } from '../../config/media';
import { GALLERY_ITEMS, type GalleryCategoryId } from '../../data/resources';
import { useLanguage } from '../../context/LanguageContext';
import { Hero } from '../../components/ui/Hero';
import { Section } from '../../components/ui/Section';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { SafeImage } from '../../components/ui/SafeImage';
import { Lightbox } from '../../components/ui/Lightbox';
import { IllustrativeMediaNote } from '../../components/ui/IllustrativeMediaNote';
import { PageMeta } from '../../components/ui/PageMeta';

const CATEGORIES: Array<{ id: GalleryCategoryId; label: { en: string; am: string } }> = [
  { id: 'all', label: { en: 'All Photos', am: 'ሁሉም ፎቶዎች' } },
  { id: 'cultivation', label: { en: 'Cultivation', am: 'ልማት' } },
  { id: 'processing', label: { en: 'Processing', am: 'አዘገጃጀት' } },
  { id: 'quality', label: { en: 'Quality Review', am: 'የጥራት ምርመራ' } },
  { id: 'export', label: { en: 'Export Logistics', am: 'የኤክስፖርት ጭነት' } },
];

export function GalleryPage() {
  const { t } = useLanguage();
  const [category, setCategory] = useState<GalleryCategoryId>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems = useMemo(() => {
    if (category === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.categoryId === category);
  }, [category]);

  return (
    <>
      <PageMeta
        title={t({ en: 'Gallery', am: 'ማዕከለ-ስዕላት' })}
        description={t({
          en: 'Illustrative Ethiopian coffee cultivation, processing, cupping, and export warehouse photography gallery.',
          am: 'የኢትዮጵያ ቡና ልማት፣ ማቀነባበር፣ ጥራት ምርመራ እና ኤክስፖርት ምሳሌያዊ ማዕከለ-ስዕላት።',
        })}
      />

      <Hero
        variant="compact"
        image={MEDIA.raisedBeds}
        imageAlt={t({
          en: 'Illustrative photograph of coffee drying beds in Ethiopian highlands',
          am: 'በአልጋ ላይ የሚደርቁ የቡና ፍሬዎች (ምሳሌያዊ ፎቶ)',
        })}
        eyebrow={t({ en: 'Resources', am: 'መረጃዎች' })}
        title={t({ en: 'Coffee Photography Gallery', am: 'የቡና ማዕከለ-ስዕላት' })}
        subtitle={t({
          en: 'Explore cultivation, raised-bed processing, quality inspection, and export warehouse scenes with full-screen lightbox viewing.',
          am: 'የልማት፣ ማቀነባበር፣ የጥራት ምርመራ እና የኤክስፖርት መጋዘን ምስሎችን በትልቁ ይመልከቱ።',
        })}
      />

      <Section tone="white" bordered spacing="md">
        <div className="space-y-6">
          <Breadcrumbs
            items={[
              { label: t({ en: 'Home', am: 'መነሻ' }), to: '/' },
              { label: t({ en: 'Resources', am: 'መረጃዎች' }) },
              { label: t({ en: 'Gallery', am: 'ማዕከለ-ስዕላት' }) },
            ]}
          />
          <IllustrativeMediaNote className="bg-surface-cool border border-border-cool rounded-sm p-4" />
        </div>
      </Section>

      <Section tone="cool" spacing="lg">
        <div className="space-y-8">
          {/* Interactive Category Filter Bar */}
          <div
            role="tablist"
            aria-label={t({ en: 'Filter gallery by category', am: 'ማዕከለ-ስዕላቱን በምድብ አጣራ' })}
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((cat) => {
              const isSelected = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setCategory(cat.id);
                    setLightboxIndex(null);
                  }}
                  className={`px-4 py-2 text-[13px] font-semibold rounded-sm border whitespace-nowrap transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-forest border-forest text-white'
                      : 'bg-white border-border-cool text-ink-muted hover:border-emerald-brand hover:text-forest'
                  }`}
                >
                  {t(cat.label)}
                </button>
              );
            })}
          </div>

          {/* Responsive Image Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="text-left bg-white border border-border-cool rounded-sm overflow-hidden flex flex-col hover:border-emerald-brand transition-colors group cursor-pointer"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-border-cool bg-surface-cool">
                  <SafeImage
                    src={item.image}
                    alt={t(item.imageAlt)}
                    className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-sm bg-forest/80 text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </div>
                <div className="p-5 space-y-1.5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-emerald-brand">
                    {t(item.categoryLabel)}
                  </p>
                  <h2 className="font-display text-[22px] leading-[1.2] font-medium text-forest">
                    {t(item.title)}
                  </h2>
                  <p className="text-[13px] leading-[1.55] text-ink-muted">{t(item.caption)}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </Section>

      <Lightbox
        items={visibleItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(next) => setLightboxIndex(next)}
      />
    </>
  );
}
