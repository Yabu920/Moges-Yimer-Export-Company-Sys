import { Bean, FlaskConical, Globe2, MapPin } from "lucide-react";
import { getPublishedProducts, productPhoto } from "../lib/catalog";
import { contactPath, photos, sitePath, type Language } from "../lib/coffee";
import { BuyingSteps } from "./buyer-guide";
import { SiteShell } from "./site-shell";

export async function CoffeeSite({ language }: { language: Language }) {
  const t = (en: string, et: string) => language === "am" ? et : en;
  const products = await getPublishedProducts();
  return <SiteShell language={language} path="/">
    <section className="hero" aria-labelledby="home-title">
      <div className="shell hero-inner">
        <div className="hero-copy">
          <p className="eyebrow">{t("Ethiopian coffee exporter", "የኢትዮጵያ ቡና ላኪ")}</p>
          <h1 id="home-title">{t("Rooted in Ethiopia.", "ከኢትዮጵያ ምድር።")}<span>{t("Grown for the World.", "ለዓለም።")}</span></h1>
          <p className="hero-description">{t("Source Ethiopian green coffee for your roastery or import business. Explore the catalog or request a sample from Moges Yimer Beyene.", "ለቡና መቁያ ወይም ለአስመጪ ንግድዎ ያልተቆላ የኢትዮጵያ ቡና ያግኙ። ካታሎጉን ይመልከቱ ወይም ከሞገስ ይመር በየነ ናሙና ይጠይቁ።")}</p>
          <div className="hero-actions">
            <a className="button button-primary" href={sitePath(language, "/products")}>{t("Explore Our Coffee", "ቡናችንን ይመልከቱ")}</a>
            <a className="button button-outline" href={contactPath(language, { kind: "sample" })}>{t("Request a Sample", "ናሙና ይጠይቁ")}</a>
          </div>
        </div>
        <figure className="hero-media">
          <img src={photos.yard} srcSet="/coffee/drying-yard-small.webp 640w, /coffee/drying-yard.webp 1040w"
            sizes="(max-width: 760px) 100vw, 56vw" fetchPriority="high" alt={t("Coffee drying beds set against green hills", "በአረንጓዴ ኮረብቶች ፊት የተዘጋጁ የቡና ማድረቂያ መደቦች")}/>
        </figure>
      </div>
    </section>
    <nav className="market-strip" aria-label={t("Coffee buying options", "የቡና ግዢ አማራጮች")}>
      <div className="shell market-inner">
        <a href={sitePath(language, "/products")}><Bean aria-hidden="true" size={21}/>{t("Green Coffee", "ያልተቆላ ቡና")}</a>
        <a href={contactPath(language, { market: "domestic", kind: "availability" })}><MapPin aria-hidden="true" size={21}/>{t("Domestic Supply", "የአገር ውስጥ አቅርቦት")}</a>
        <a href={contactPath(language, { market: "international", kind: "availability" })}><Globe2 aria-hidden="true" size={21}/>{t("Export Inquiries", "የኤክስፖርት ጥያቄ")}</a>
        <a href={contactPath(language, { kind: "sample" })}><FlaskConical aria-hidden="true" size={21}/>{t("Coffee Samples", "የቡና ናሙናዎች")}</a>
      </div>
    </nav>
    <section className="shell section featured-coffee" id="coffee">
      <div className="featured-heading">
        <div><p className="eyebrow">{t("Our coffee collection", "የቡና ስብስባችን")}</p>
          <h2>{t("Explore Ethiopian green coffee.", "ያልተቆላ የኢትዮጵያ ቡናን ይመልከቱ።")}</h2></div>
        <a className="button button-light" href={sitePath(language, "/products")}>{t("View catalog", "ካታሎግ ይመልከቱ")} ↗</a>
      </div>
      {products === null ? <p role="status">{t("The catalog is temporarily unavailable.", "ካታሎጉ ለጊዜው አይገኝም።")}</p> : products.length === 0 ? <p>{t("Contact us for current coffee offerings.", "ስለሚገኘው ቡና ያነጋግሩን።")}</p> :
        <div className="catalog-grid">{products.slice(0,3).map(coffee => {
          const image = productPhoto(coffee);
          return <article className="catalog-card" key={coffee.slug}>
            <img src={image.url} alt={t(image.label, image.labelAm)} loading="lazy" decoding="async"/>
            <div><p className="eyebrow">{t(coffee.originEn, coffee.originAm) || t("Ethiopian coffee", "የኢትዮጵያ ቡና")}</p>
              <h3>{t(coffee.nameEn, coffee.nameAm)}</h3><p>{t(coffee.descriptionEn, coffee.descriptionAm)}</p>
              <a className="button button-dark" href={sitePath(language, "/products/" + coffee.slug)}>{t("View details", "ዝርዝሩን ይመልከቱ")} ↗</a>
            </div>
          </article>;
        })}</div>}
    </section>
    <section className="story home-story" id="story">
      <div className="shell split section">
        <div className="section-copy">
          <p className="eyebrow"><span/>{t("ABOUT US", "ስለ እኛ")}</p>
          <h2>{t("A closer look at our coffee.", "ቡናችንን በቅርበት ይመልከቱ።")}</h2>
          <p>{t("Meet Moges Yimer Beyene and see photos of coffee cherries and drying beds from the business.", "ስለ ሞገስ ይመር በየነ ይወቁ። ድርጅቱ ያቀረባቸውን የቡና ፍሬዎችና የማድረቂያ መደቦች ፎቶዎችም ይመልከቱ።")}</p>
          <div className="inline-actions">
            <a className="button button-dark" href={sitePath(language, "/about")}>{t("About Our Business", "ስለ ድርጅታችን")}</a>
            <a className="button button-light" href={sitePath(language, "/origins")}>{t("Explore Coffee Origins", "የቡና መገኛዎችን ይመልከቱ")}</a>
          </div>
        </div>
        <figure className="coffee-photo"><img src={photos.cherries} alt={t("Coffee cherries on a drying bed", "በማድረቂያ መደብ ላይ የተዘረጉ የቡና ፍሬዎች")} loading="lazy" decoding="async"/></figure>
      </div>
    </section>
    <section className="origin-band"><div className="shell section split"><figure className="coffee-photo"><img src={photos.beds} loading="lazy" decoding="async" alt={t("Raised coffee drying beds", "የቡና ማድረቂያ መደቦች")}/></figure><div className="section-copy"><p className="eyebrow">{t("From origin to buyer", "ከመገኛ እስከ ገዢ")}</p><h2>{t("Know the coffee behind your next purchase.", "የሚገዙትን ቡና ይወቁ።")}</h2><p>{t("Explore published origins, preparation methods and the quality information to request before confirming an order.", "የቡና መገኛዎችን፣ የዝግጅት ዘዴዎችንና የጥራት መረጃዎችን ይመልከቱ።")}</p><div className="inline-actions"><a className="button button-primary" href={sitePath(language, "/origins")}>{t("Explore origins", "መገኛዎች")}</a><a className="button button-outline" href={sitePath(language, "/quality")}>{t("Quality & processing", "ጥራትና ዝግጅት")}</a></div></div></div></section>
    <BuyingSteps language={language}/>
    <section className="shell home-buyer-banner" id="buyers">
      <h2 id="inquire">{t("Buying in Ethiopia or abroad?", "በኢትዮጵያ ውስጥ ወይስ ለውጭ ገበያ ይገዛሉ?")}</h2>
      <div className="inline-actions">
        <a className="button button-primary" href={contactPath(language)}>{t("Send an Inquiry", "ጥያቄ ይላኩ")}</a>
        <a className="button button-outline" href={sitePath(language, "/buyer-guide")}>{t("Read the Buyer Guide", "የገዢ መመሪያውን ያንብቡ")}</a>
      </div>
    </section>
  </SiteShell>;
}
