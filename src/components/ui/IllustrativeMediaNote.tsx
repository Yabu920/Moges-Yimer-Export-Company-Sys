import { useLanguage } from '../../context/LanguageContext';

interface IllustrativeMediaNoteProps {
  tone?: 'light' | 'dark';
  className?: string;
}

export function IllustrativeMediaNote({
  tone = 'light',
  className = '',
}: IllustrativeMediaNoteProps) {
  const { t } = useLanguage();
  const colorClass = tone === 'dark' ? 'text-ink-on-dark/80' : 'text-ink-muted';

  return (
    <p className={`text-[12px] leading-[1.5] ${colorClass} ${className}`}>
      {t({
        en: 'Illustrative Ethiopian coffee photography representing regional practices; not verified photos of company-owned facilities or farms.',
        am: 'የኢትዮጵያን የቡና ልማት የሚወክሉ ምሳሌያዊ ምስሎች እንጂ የኩባንያው የተረጋገጡ እርሻ ወይም ፋብሪካ ፎቶዎች አይደሉም።',
      })}
    </p>
  );
}
