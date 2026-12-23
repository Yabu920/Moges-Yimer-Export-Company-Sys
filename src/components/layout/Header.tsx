import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { PUBLIC_NAV_ITEMS } from '../../config/navigation';
import { SITE_CONFIG } from '../../config/site';
import { useLanguage } from '../../context/LanguageContext';
import { ButtonLink } from '../ui/Button';

export function Header() {
  const { language, setLanguage, t } = useLanguage();
  const location = useLocation();
  const isHome = location.pathname === '/';

  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);

  const navContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menus on route navigation
  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
    setMobileAccordion(null);
  }, [location.pathname, location.hash]);

  // Close dropdown on outside click or Escape key
  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (navContainerRef.current && !navContainerRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const useDarkSurface = isHome && !scrolled && !mobileOpen;

  const headerClasses = useDarkSurface
    ? 'bg-forest/88 text-white border-white/15 backdrop-blur-sm'
    : 'bg-white text-forest border-border-cool';

  return (
    <header
      ref={navContainerRef}
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-200 ${headerClasses}`}
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 h-[72px] flex items-center justify-between gap-4">
        {/* Brand Wordmark */}
        <Link
          to="/"
          className={`font-display text-[22px] sm:text-[24px] font-semibold tracking-[-0.01em] whitespace-nowrap shrink-0 transition-colors ${
            useDarkSurface ? 'text-white hover:text-[#7CD4B0]' : 'text-forest hover:text-emerald-brand'
          }`}
        >
          {SITE_CONFIG.brandName}
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label={t({ en: 'Primary navigation', am: 'ዋና አሰሳ' })}
          className="hidden lg:flex items-center gap-6"
        >
          {PUBLIC_NAV_ITEMS.map((item) => {
            if (!item.children) {
              const isActive = item.to === location.pathname;
              return (
                <Link
                  key={item.id}
                  to={item.to ?? '/'}
                  className={`text-[14px] font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                    isActive
                      ? useDarkSurface
                        ? 'border-[#7CD4B0] text-white'
                        : 'border-emerald-brand text-forest'
                      : useDarkSurface
                        ? 'border-transparent text-white/90 hover:text-white hover:border-white/40'
                        : 'border-transparent text-ink-muted hover:text-forest hover:border-border-strong'
                  }`}
                >
                  {t(item.label)}
                </Link>
              );
            }

            const isExpanded = openDropdown === item.id;
            const dropdownId = `desktop-menu-${item.id}`;

            return (
              <div
                key={item.id}
                className="relative"
                onMouseEnter={() => setOpenDropdown(item.id)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  aria-controls={dropdownId}
                  onClick={() => setOpenDropdown(isExpanded ? null : item.id)}
                  className={`inline-flex items-center gap-1 text-[14px] font-medium whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent transition-colors cursor-pointer ${
                    useDarkSurface
                      ? 'text-white/90 hover:text-white'
                      : 'text-ink-muted hover:text-forest'
                  }`}
                >
                  <span>{t(item.label)}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-150 ${
                      isExpanded ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isExpanded ? (
                  <div
                    id={dropdownId}
                    role="menu"
                    className="absolute left-0 top-full pt-3 w-[300px] z-50"
                  >
                    <div className="bg-white border border-border-cool rounded-sm py-2 shadow-sm">
                      {item.children.map((sub) => (
                        <Link
                          key={sub.to}
                          to={sub.to}
                          role="menuitem"
                          onClick={() => setOpenDropdown(null)}
                          className="block px-4 py-3 hover:bg-surface-cool transition-colors"
                        >
                          <span className="block text-[14px] font-semibold text-forest">
                            {t(sub.label)}
                          </span>
                          <span className="block text-[12px] leading-[1.45] text-ink-muted mt-0.5">
                            {t(sub.description)}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          {/* Language Switcher */}
          <div
            role="group"
            aria-label={t({ en: 'Language switcher', am: 'ቋንቋ መምረጫ' })}
            className={`hidden sm:inline-flex items-center rounded-sm border overflow-hidden ${
              useDarkSurface ? 'border-white/25' : 'border-border-cool'
            }`}
          >
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              className={`px-2.5 py-1.5 text-[12px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                language === 'en'
                  ? 'bg-emerald-brand text-white'
                  : useDarkSurface
                    ? 'text-white/85 hover:text-white'
                    : 'text-ink-muted hover:text-forest'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage('am')}
              aria-pressed={language === 'am'}
              className={`px-2.5 py-1.5 text-[12px] font-am font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                language === 'am'
                  ? 'bg-emerald-brand text-white'
                  : useDarkSurface
                    ? 'text-white/85 hover:text-white'
                    : 'text-ink-muted hover:text-forest'
              }`}
            >
              አማ
            </button>
          </div>

          <ButtonLink
            to="/request-quote"
            variant="emerald"
            size="sm"
            className="hidden sm:inline-flex"
          >
            {t({ en: 'Request a Quote', am: 'ዋጋ ይጠይቁ' })}
          </ButtonLink>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm border transition-colors cursor-pointer ${
              useDarkSurface
                ? 'border-white/25 text-white hover:bg-white/10'
                : 'border-border-cool text-forest hover:bg-surface-cool'
            }`}
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Accessible Mobile Accordion Drawer */}
      {mobileOpen ? (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden bg-white text-forest border-t border-border-cool max-h-[calc(100vh-72px)] overflow-y-auto"
        >
          <nav
            aria-label={t({ en: 'Mobile navigation', am: 'የሞባይል አሰሳ' })}
            className="px-5 py-4 divide-y divide-border-cool"
          >
            {PUBLIC_NAV_ITEMS.map((item) => {
              if (!item.children) {
                return (
                  <Link
                    key={item.id}
                    to={item.to ?? '/'}
                    onClick={() => setMobileOpen(false)}
                    className="block py-3.5 text-[15px] font-semibold text-forest hover:text-emerald-brand"
                  >
                    {t(item.label)}
                  </Link>
                );
              }

              const isExpanded = mobileAccordion === item.id;
              const panelId = `mobile-accordion-${item.id}`;

              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls={panelId}
                    onClick={() => setMobileAccordion(isExpanded ? null : item.id)}
                    className="w-full py-3.5 flex items-center justify-between text-[15px] font-semibold text-forest cursor-pointer"
                  >
                    <span>{t(item.label)}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-ink-muted transition-transform duration-150 ${
                        isExpanded ? 'rotate-180 text-emerald-brand' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isExpanded ? (
                    <div id={panelId} className="pb-3 pl-3 space-y-1">
                      {item.children.map((sub) => (
                        <Link
                          key={sub.to}
                          to={sub.to}
                          onClick={() => setMobileOpen(false)}
                          className="block py-2 px-3 rounded-sm hover:bg-surface-cool"
                        >
                          <span className="block text-[14px] font-medium text-forest">
                            {t(sub.label)}
                          </span>
                          <span className="block text-[12px] text-ink-muted mt-0.5">
                            {t(sub.description)}
                          </span>
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              );
            })}

            <div className="pt-4 pb-2 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-medium text-ink-muted">
                  {t({ en: 'Language', am: 'ቋንቋ' })}
                </span>
                <div className="inline-flex rounded-sm border border-border-cool overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setLanguage('en')}
                    aria-pressed={language === 'en'}
                    className={`px-3 py-1.5 text-[12px] font-semibold cursor-pointer ${
                      language === 'en' ? 'bg-emerald-brand text-white' : 'text-ink-muted'
                    }`}
                  >
                    EN
                  </button>
                  <button
                    type="button"
                    onClick={() => setLanguage('am')}
                    aria-pressed={language === 'am'}
                    className={`px-3 py-1.5 text-[12px] font-am font-semibold cursor-pointer ${
                      language === 'am' ? 'bg-emerald-brand text-white' : 'text-ink-muted'
                    }`}
                  >
                    አማ
                  </button>
                </div>
              </div>

              <ButtonLink to="/request-quote" variant="emerald" size="md" className="w-full">
                {t({ en: 'Request a Quote', am: 'ዋጋ ይጠይቁ' })}
              </ButtonLink>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
