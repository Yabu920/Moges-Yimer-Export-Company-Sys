import type { ReactNode } from "react";
import { Globe2, Menu } from "lucide-react";
import { brand, contactPath, sitePath, type Language } from "../lib/coffee";

export const sitePages = [
  { path: "/", en: "Home", am: "መነሻ" },
  { path: "/about", en: "About Us", am: "ስለ እኛ" },
  { path: "/products", en: "Products", am: "ምርቶች" },
  { path: "/origins", en: "Origins", am: "መገኛዎች" },
  { path: "/quality", en: "Quality", am: "ጥራት" },
  { path: "/services", en: "Services", am: "አገልግሎቶች" },
  { path: "/buyer-guide", en: "Buyer Guide", am: "የገዢ መመሪያ" },
  { path: "/contact", en: "Contact", am: "ያነጋግሩን" },
] as const;

export function SiteShell({ language, path, switchPath = path, children }: {
  language: Language;
  path: string;
  switchPath?: string;
  children: ReactNode;
}) {
  const product = path.startsWith("/products/") ? path.slice("/products/".length) : undefined;
  const am = language === "am";
  const alternate = am ? "en" : "am";
  const t = (en: string, et: string) => am ? et : en;
  const name = t(brand, "ሞገስ ይመር በየነ");
  const exporter = t("Ethiopian Coffee Exporter", "የኢትዮጵያ ቡና ላኪ");

  const navigationLabel = t("Main navigation", "ዋና ማውጫ");
  const navigation = sitePages.map(page => {
    const active = path === page.path;
    const selected = active || (page.path === "/products" && path.startsWith("/products/"));
    return <a key={page.path} href={sitePath(language, page.path)} aria-current={active ? "page" : undefined} data-selected={selected || undefined}>{page[language]}</a>;
  });
  return <div className="site" lang={language}>
    <a className="skip" href="#main">{t("Skip to content", "ወደ ዋናው ይዘት ይሂዱ")}</a>
    <header className="site-header" id="top">
      <div className="shell header-inner">
        <a className="brand" href={sitePath(language)}>
          <img src="/mark.svg" width="43" height="43" alt=""/>
          <span>{name}<small>{exporter}</small></span>
        </a>
        <nav className="nav desktop-nav" aria-label={navigationLabel}>{navigation}</nav>
        <div className="header-actions">
          {path !== "/contact" && <a className="button button-dark header-quote" href={contactPath(language, { kind: "availability", product })}>{t("Request a Quote", "ዋጋ ይጠይቁ")}</a>}
          <a className="language" href={sitePath(alternate, switchPath)} hrefLang={alternate} lang={alternate} aria-label={am ? "Read in English" : "በአማርኛ ያንብቡ"}><Globe2 size={17}/>{t("አማ", "EN")}</a>
          <details className="mobile-menu">
            <summary><Menu aria-hidden="true" size={21}/><span>{t("Menu", "ማውጫ")}</span></summary>
            <nav className="nav mobile-nav" aria-label={navigationLabel}>{navigation}</nav>
          </details>
        </div>
      </div>
    </header>
    <main id="main" tabIndex={-1}>{children}</main>
    <footer className="site-footer">
      <div className="shell footer-inner">
        <div className="footer-company">
          <a className="brand" href={sitePath(language)}><img src="/mark.svg" width="43" height="43" alt=""/><span>{name}<small>{exporter}</small></span></a>
          <p>{t("Ethiopian green coffee for buyers in Ethiopia and abroad.", "ያልተቆላ የኢትዮጵያ ቡና ለአገር ውስጥና ለውጭ ገዢዎች።")}</p>
        </div>
        <nav className="footer-group" aria-label={t("Explore the site", "ድረ ገጹን ይመልከቱ")}>
          <h2>{t("Explore", "ይመልከቱ")}</h2>
          {sitePages.slice(1, -1).map(page => <a key={page.path} href={sitePath(language, page.path)}>{page[language]}</a>)}
        </nav>
        <nav className="footer-group" aria-label={t("Buyer links", "የገዢ አገናኞች")}>
          <h2>{t("For Buyers", "ለገዢዎች")}</h2>
          <a href={contactPath(language, { kind: "availability" })}>{t("Request a Quote", "ዋጋ ይጠይቁ")}</a>
          <a href={contactPath(language, { kind: "sample" })}>{t("Request a Sample", "ናሙና ይጠይቁ")}</a>
          <a href={sitePath(language, "/contact")}>{t("Contact", "ያነጋግሩን")}</a>
        </nav>
        <div className="footer-base"><span>© {name}</span><a href="/admin">{t("Admin", "አስተዳደር")}</a></div>
      </div>
    </footer>
  </div>;
}
