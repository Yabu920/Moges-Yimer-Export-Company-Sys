import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import type { GalleryItem } from '../../data/resources';
import { SafeImage } from './SafeImage';

interface LightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function Lightbox({ items, activeIndex, onClose, onChangeIndex }: LightboxProps) {
  const { t } = useLanguage();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % items.length);
      } else if (event.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, items.length, onClose, onChangeIndex]);

  if (activeIndex === null || !items[activeIndex]) {
    return null;
  }

  const current = items[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t(current.title)}
      className="fixed inset-0 z-[100] bg-forest/95 flex flex-col justify-between p-4 sm:p-6"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4 text-white max-w-[1200px] w-full mx-auto">
        <p className="text-[13px] text-ink-on-dark tabular-nums">
          {activeIndex + 1} / {items.length} <span aria-hidden="true">·</span> {t(current.categoryLabel)}
        </p>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label={t({ en: 'Close gallery preview', am: 'የምስል እይታውን ዝጋ' })}
          className="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-white/25 text-white hover:bg-white/10 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      {/* Main Image */}
      <div className="relative flex-1 flex items-center justify-center max-w-[1200px] w-full mx-auto my-4 min-h-0">
        {items.length > 1 ? (
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
            aria-label={t({ en: 'Previous image', am: 'ቀዳሚ ምስል' })}
            className="absolute left-0 sm:left-2 z-10 inline-flex items-center justify-center w-11 h-11 rounded-sm bg-forest/80 border border-white/25 text-white hover:bg-emerald-brand transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
        ) : null}

        <div className="max-h-full max-w-[920px] w-full overflow-hidden rounded-sm border border-white/15 bg-forest-soft">
          <SafeImage
            src={current.image}
            alt={t(current.imageAlt)}
            loading="eager"
            className="w-full max-h-[65vh] object-contain mx-auto"
          />
        </div>

        {items.length > 1 ? (
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
            aria-label={t({ en: 'Next image', am: 'ቀጣይ ምስል' })}
            className="absolute right-0 sm:right-2 z-10 inline-flex items-center justify-center w-11 h-11 rounded-sm bg-forest/80 border border-white/25 text-white hover:bg-emerald-brand transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        ) : null}
      </div>

      {/* Caption */}
      <div className="max-w-[780px] w-full mx-auto text-center space-y-1">
        <h2 className="font-display text-[26px] leading-[1.2] font-medium text-white">
          {t(current.title)}
        </h2>
        <p className="text-[13px] leading-[1.55] text-ink-on-dark">{t(current.caption)}</p>
      </div>
    </div>
  );
}
