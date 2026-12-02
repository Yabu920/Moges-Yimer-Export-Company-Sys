import { Bean, Globe2, MapPin } from "lucide-react";
import { getPublishedProducts, productPhoto } from "../lib/catalog";
import { contactPath, photos, sitePath, type Language } from "../lib/coffee";
import { BuyingSteps } from "./buyer-guide";
import { SiteShell } from "./site-shell";

export async function CoffeeSite({ language }: { language: Language }) {
  const t = (en: string, et: string) => language === "am" ? et : en;
  const [coffee] = await getPublishedProducts() ?? [];
  const image = coffee && productPhoto(coffee);
  return <SiteShell language={language} path="/">
    <section className="hero" aria-labelledby="home-title">
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="eyebrow"><span/>{t("ETHIOPIAN COFFEE EXPORTER", "የኢትዮጵያ ቡና ላኪ")}</p>
          <h1 id="home-title">{t("Ethiopian coffee", "የኢትዮጵያ ቡና")}<br/><em>{t("from the source.", "ከመገኛው።")}</em></h1>
          <p className="hero-description">{t("Explore green coffee from Moges Yimer Beyene for local purchase and international trade.", "ለአገር ውስጥ ግዢና ለውጭ ንግድ የሞገስ ይመር በየነን ያልተቆላ ቡና ይመልከቱ።")}</p>
          <div className="hero-actions">
            <a className="button button-primary" href={sitePath(language, "/products")}>{t("Explore Our Coffee", "ቡናችንን ይመልከቱ")}</a>
            <a className="button button-outline" href={contactPath(language, { kind: "sample" })}>{t("Request a Sample", "ናሙና ይጠይቁ")}</a>
          </div>
        </div>
        <div className="hero-art">
          <div className="hero-orbit" aria-hidden="true"/>
          <figure className="hero-media">
            <img src={photos.yard} srcSet="/coffee/drying-yard-small.webp 640w, /coffee/drying-yard.webp 1040w"
              sizes="(max-width: 760px) 80vw, 43vw" fetchPriority="high" alt={t("Coffee drying beds set against green hills", "በአረንጓዴ ኮረብቶች ፊት የተዘጋጁ የቡና ማድረቂያ መደቦች")}/>
            <figcaption>{t("Coffee drying beds", "የቡና ማድረቂያ መደቦች")}</figcaption>
          </figure>
          <div className="hero-cherries" aria-hidden="true"><img src="/coffee/cherries-small.webp" alt="" width="280" height="373" decoding="async"/></div>
          <div className="hero-beans" aria-hidden="true"><img src="/coffee/green-coffee-small.webp" alt="" width="380" height="506" decoding="async"/></div>
          <div className="hero-weave" aria-hidden="true"/>
        </div>
      </div>
    </section>
    <div className="market-strip">
      <div className="shell market-inner">
        <span><Bean size={20}/>{t("Ethiopian Green Coffee", "ያልተቆላ የኢትዮጵያ ቡና")}</span>
        <span><MapPin size={20}/>{t("Domestic Supply", "የአገር ውስጥ አቅርቦት")}</span>
        <span><Globe2 size={20}/>{t("International Trade", "ዓለም አቀፍ ንግድ")}</span>
      </div>
    </div>
    {coffee && image && <section className="shell split section" id="coffee">
      <figure className="coffee-photo"><img src={image.url} alt={t(image.label, image.labelAm)} loading="lazy" decoding="async"/></figure>
      <div className="section-copy">
        <p className="eyebrow"><span/>{t("OUR COFFEE", "ቡናችን")}</p>
        <h2>{t(coffee.nameEn, coffee.nameAm)}</h2>
        <p>{t(coffee.descriptionEn, coffee.descriptionAm)}</p>
        <a className="button button-dark" href={sitePath(language, `/products/${coffee.slug}`)}>{t("View Product Details", "የምርቱን ዝርዝር ይመልከቱ")}</a>
      </div>
    </section>}
    <section className="story" id="story">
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
    <BuyingSteps language={language}/>
    <section className="shell section buyer-section home-buyer-banner" id="buyers">
      <h2 id="inquire">{t("Buying in Ethiopia or abroad?", "በኢትዮጵያ ውስጥ ወይስ ለውጭ ገበያ ይገዛሉ?")}</h2>
      <div className="inline-actions">
        <a className="button button-dark" href={contactPath(language)}>{t("Send an Inquiry", "ጥያቄ ይላኩ")}</a>
        <a className="button button-light" href={sitePath(language, "/buyer-guide")}>{t("Read the Buyer Guide", "የገዢ መመሪያውን ያንብቡ")}</a>
      </div>
    </section>
  </SiteShell>;
}
