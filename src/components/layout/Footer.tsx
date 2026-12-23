import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../../config/site';
import { useLanguage } from '../../context/LanguageContext';

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-forest text-white">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 pt-16 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4 pr-0 lg:pr-8">
            <Link to="/" className="inline-block font-display text-[26px] font-semibold text-white">
              {SITE_CONFIG.brandFullName}
            </Link>
            <p className="text-[14px] font-am text-[#7CD4B0]">{SITE_CONFIG.brandAmharic}</p>
            <p className="text-[14px] leading-[1.65] text-ink-on-dark max-w-sm">
              {t({
                en: 'Rooted in Ethiopia. Grown for the World. Prepared for traceable specialty green coffee sourcing and international B2B trade.',
                am: 'መሠረቱ ኢትዮጵያ። ለዓለም የበቀለ። ለታማኝ እና ግልጽ የኢትዮጵያ አረንጓዴ ቡና ኤክስፖርት።',
              })}
            </p>
            <p className="text-[13px] text-ink-on-dark/80">
              {t({
                en: 'Verified export desk address and direct contact details will be published upon Phase 2 onboarding.',
                am: 'የተረጋገጠው የቢሮ አድራሻ እና የመገናኛ መረጃ በምዕራፍ 2 ይታተማል።',
              })}
            </p>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="text-[12px] font-semibold tracking-[0.12em] uppercase text-[#7CD4B0]">
              {t({ en: 'About Us', am: 'ስለ እኛ' })}
            </h2>
            <ul className="space-y-2.5 text-[14px] text-ink-on-dark">
              <li>
                <Link to="/about/our-story" className="hover:text-white transition-colors">
                  {t({ en: 'Our Story', am: 'ታሪካችን' })}
                </Link>
              </li>
              <li>
                <Link to="/about/our-farm" className="hover:text-white transition-colors">
                  {t({ en: 'Our Farm', am: 'እርሻችን' })}
                </Link>
              </li>
              <li>
                <Link to="/about/sustainability" className="hover:text-white transition-colors">
                  {t({ en: 'Sustainability', am: 'ዘላቂነት' })}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  {t({ en: 'Contact', am: 'ያግኙን' })}
                </Link>
              </li>
            </ul>
          </div>

          {/* Coffee & Export Links */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="text-[12px] font-semibold tracking-[0.12em] uppercase text-[#7CD4B0]">
              {t({ en: 'Coffee & Export', am: 'ቡና እና ኤክስፖርት' })}
            </h2>
            <ul className="space-y-2.5 text-[14px] text-ink-on-dark">
              <li>
                <Link to="/coffee/catalog" className="hover:text-white transition-colors">
                  {t({ en: 'Coffee Catalog', am: 'የቡና ዝርዝር' })}
                </Link>
              </li>
              <li>
                <Link to="/coffee/origins" className="hover:text-white transition-colors">
                  {t({ en: 'Coffee Origins', am: 'የቡና መገኛዎች' })}
                </Link>
              </li>
              <li>
                <Link to="/coffee/quality-processing" className="hover:text-white transition-colors">
                  {t({ en: 'Quality & Processing', am: 'ጥራት እና አዘገጃጀት' })}
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors">
                  {t({ en: 'Export Services', am: 'የኤክስፖርት አገልግሎቶች' })}
                </Link>
              </li>
            </ul>
          </div>

          {/* Buyer & Resources Links */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="text-[12px] font-semibold tracking-[0.12em] uppercase text-gold-accent">
              {t({ en: 'Resources & Buyers', am: 'መረጃዎች እና ገዢዎች' })}
            </h2>
            <ul className="space-y-2.5 text-[14px] text-ink-on-dark">
              <li>
                <Link to="/buyer-center" className="hover:text-white transition-colors">
                  {t({ en: 'Buyer Center', am: 'የገዢዎች ማዕከል' })}
                </Link>
              </li>
              <li>
                <Link to="/request-sample" className="hover:text-white transition-colors">
                  {t({ en: 'Request a Sample', am: 'ናሙና ይጠይቁ' })}
                </Link>
              </li>
              <li>
                <Link to="/request-quote" className="hover:text-white transition-colors">
                  {t({ en: 'Request a Quote', am: 'ዋጋ ይጠይቁ' })}
                </Link>
              </li>
              <li>
                <Link to="/resources/gallery" className="hover:text-white transition-colors">
                  {t({ en: 'Gallery', am: 'ማዕከለ-ስዕላት' })}
                </Link>
              </li>
              <li>
                <Link to="/resources/journal" className="hover:text-white transition-colors">
                  {t({ en: 'Journal & News', am: 'መጽሔት እና ዜና' })}
                </Link>
              </li>
              <li>
                <Link to="/resources/faq" className="hover:text-white transition-colors">
                  {t({ en: 'FAQ', am: 'ተደጋጋሚ ጥያቄዎች' })}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[13px] text-ink-on-dark/80">
          <p>
            © {year} {SITE_CONFIG.brandFullName}. {t({ en: 'All rights reserved.', am: 'መብቱ በህግ የተጠበቀ ነው።' })}
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link to="/search" className="hover:text-white transition-colors">
              {t({ en: 'Search', am: 'ፍለጋ' })}
            </Link>
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              {t({ en: 'Privacy Policy (Draft)', am: 'የግላዊነት ፖሊሲ (ረቂቅ)' })}
            </Link>
            <Link to="/terms-conditions" className="hover:text-white transition-colors">
              {t({ en: 'Terms & Conditions (Draft)', am: 'ውሎች (ረቂቅ)' })}
            </Link>
            <a
              href={SITE_CONFIG.designPreviewPath}
              className="hover:text-white transition-colors"
            >
              {t({ en: 'Design Reference', am: 'የዲዛይን ማመሳከሪያ' })}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
