import { cache, type ReactNode } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Globe2, Mail, MapPin, Package } from "lucide-react";
import { getPublishedProduct, getPublishedProducts, productPhoto, productSpecifications, type Product } from "../lib/catalog";
import { brand, coffeeProcesses, contactPath, isInquiryKind, isMarket, isProductSlug, lotAvailability, photos, sitePath, type Language } from "../lib/coffee";
import { BuyerGuide } from "./buyer-guide";
import { InquiryForm } from "./inquiry-form";
import { CoffeeOrigins, CoffeeQuality } from "./origin-quality";
import { SiteShell, sitePages } from "./site-shell";

export type SectionProps = {
  params: Promise<{ section: string[] }>;
  searchParams: Promise<{ inquiry?: string; market?: string; kind?: string; product?: string; q?: string; process?: string; availability?: string }>;
};

function translate(language: Language) {
  return (english: string, amharic: string) => language === "am" ? amharic : english;
}

function resolvePage(parts: string[]) {
  const [section, slug] = parts;
  if (parts.length === 1 && sitePages.some(page => page.path === "/" + section)) return { section, path: "/" + section };
  if (parts.length === 2 && section === "products" && isProductSlug(slug)) return { section, slug, path: `/products/${slug}` };
  return null;
}

const lookupProduct = cache(async (slug: string) => {
  try {
    return { product: await getPublishedProduct(slug), unavailable: false };
  } catch {
    return { product: null, unavailable: true };
  }
});

export async function sectionMetadata(language: Language, params: SectionProps["params"]): Promise<Metadata> {
  const page = resolvePage((await params).section);
  if (!page) return {};
  const label = sitePages.find(item => item.path === "/" + page.section)?.[language];
  const product = page.slug ? (await lookupProduct(page.slug)).product : null;
  const t = translate(language);
  return {
    title: `${product ? t(product.nameEn, product.nameAm) : label} | ${t(brand, "ሞገስ ይመር በየነ")}`,
    ...(product ? { description: t(product.descriptionEn, product.descriptionAm) } : {}),
  };
}

function PageHeading({ title, description, children }: { title: string; description?: string; children?: ReactNode }) {
  return <section className="page-heading">
    <div className="shell page-heading-inner">
      {children}
      <h1>{title}</h1>
      {description && <p>{description}</p>}
    </div>
  </section>;
}

function About({ language }: { language: Language }) {
  const t = translate(language);
  return <>
    <PageHeading title={t("About Us", "ስለ እኛ")} description={t("Moges Yimer Beyene · Ethiopian coffee exporter", "ሞገስ ይመር በየነ · የኢትዮጵያ ቡና ላኪ")}/>
    <section className="shell split section">
      <div className="section-copy">
        <h2>{t("Ethiopian coffee for buyers at home and abroad.", "የኢትዮጵያ ቡና ለአገር ውስጥና ለውጭ ገዢዎች።")}</h2>
        <p>{t("Moges Yimer Beyene is an Ethiopian coffee exporter serving local and international buyers. If you are sourcing green coffee, share your requirements so we can discuss available lots and the details of your order.", "ሞገስ ይመር በየነ ለአገር ውስጥና ለውጭ ገዢዎች የኢትዮጵያ ቡና ያቀርባል። ያልተቆላ ቡና እየፈለጉ ከሆነ፣ ስለሚገኘው ቡናና ስለ ትዕዛዝዎ ለመነጋገር የሚፈልጉትን ይግለጹልን።")}</p>
        <p>{t("The Ethiopian Coffee Buying Guide lists Moges Yimer Beyene Coffee among Ethiopian producers. The photographs below show coffee cherries and raised drying beds. Ask for the origin and preparation details of the specific lot you are considering.", "የኢትዮጵያ ቡና ግዢ መመሪያ ሞገስ ይመር በየነ ቡናን ከኢትዮጵያ ቡና አምራቾች መካከል ይዘረዝራል። ከታች ያሉት ፎቶዎች የቡና ፍሬዎችንና የማድረቂያ መደቦችን ያሳያሉ። ሊገዙት ያሰቡትን ሎት መገኛና የዝግጅት ዝርዝር ይጠይቁ።")} <a href="https://bootcoffee.com/wp-content/uploads/2013/01/Ethiopian_Coffee_Buying_Guide.pdf">{t("Read the buying guide (PDF)", "የቡና ግዢ መመሪያውን ያንብቡ (PDF)")}</a></p>
        <div className="inline-actions">
          <a className="button button-dark" href={sitePath(language, "/products")}>{t("Explore Our Coffee", "ቡናችንን ይመልከቱ")}</a>
          <a className="button button-light" href="#gallery">{t("See the Coffee Gallery", "የቡና ፎቶዎችን ይመልከቱ")}</a>
        </div>
      </div>
      <figure className="coffee-photo"><img src={photos.yard} alt={t("Coffee drying beds set against green hills", "በአረንጓዴ ኮረብቶች ፊት የተዘጋጁ የቡና ማድረቂያ መደቦች")}/></figure>
    </section>
    <section className="story" id="gallery">
      <div className="shell section">
        <div className="story-intro"><h2>{t("Coffee preparation in photos", "የቡና ዝግጅት በፎቶ")}</h2></div>
        <div className="gallery">
          <figure><img src={photos.cherries} loading="lazy" alt={t("Red coffee cherries spread on a raised bed", "በማድረቂያ መደብ ላይ የተዘረጉ ቀይ የቡና ፍሬዎች")}/><figcaption>{t("Coffee cherries", "የቡና ፍሬዎች")}</figcaption></figure>
          <figure><img src={photos.beds} loading="lazy" alt={t("Rows of elevated drying beds outdoors", "ከቤት ውጭ በረድፍ የተዘጋጁ ማድረቂያ መደቦች")}/><figcaption>{t("Raised drying beds", "የቡና ማድረቂያ መደቦች")}</figcaption></figure>
        </div>
      </div>
    </section>
    <section className="shell section buyer-section">
      <h2>{t("Who we work with", "የምናገለግላቸው ገዢዎች")}</h2>
      <div className="buyer-info-grid">
        <article><h3>{t("Ethiopian buyers", "የአገር ውስጥ ገዢዎች")}</h3><p>{t("Roasters and resellers in Ethiopia can share their required volume and delivery city when asking about local supply.", "በኢትዮጵያ ያሉ ቡና ቆዪዎችና መልሰው የሚሸጡ ነጋዴዎች ስለ አቅርቦት ሲጠይቁ የሚፈልጉትን መጠንና የማድረሻ ከተማ መግለጽ ይችላሉ።")}</p></article>
        <article><h3>{t("International buyers", "የውጭ ገዢዎች")}</h3><p>{t("Importers, roasters and distributors can request lot details and share their destination, intended volume and shipping requirements.", "አስመጪዎች፣ ቡና ቆዪዎችና አከፋፋዮች የሎት መረጃ መጠየቅ እና መዳረሻ፣ የሚፈልጉትን መጠንና የጭነት መስፈርቶች መግለጽ ይችላሉ።")}</p></article>
      </div>
    </section>
  </>;
}

async function Products({ language, query }: { language: Language; query: Awaited<SectionProps["searchParams"]> }) {
  const t = translate(language);
  const products = await getPublishedProducts();
  const keyword = typeof query.q === "string" ? query.q.trim().slice(0, 80) : "";
  const process = coffeeProcesses.find(item => item.key === query.process)?.key ?? "";
  const availability = lotAvailability.find(item => item.key === query.availability)?.key ?? "";
  const visible = products?.filter(product => {
    const searchable = [product.nameEn, product.nameAm, product.originEn, product.originAm, product.grade, product.harvest, product.lotReference].join(" ").toLowerCase();
    return (!process || product.processing === process)
      && (!availability || product.availability === availability)
      && searchable.includes(keyword.toLowerCase());
  });
  const url = sitePath(language, "/products");
  const filters = new URLSearchParams();
  if (keyword) filters.set("q", keyword);
  if (process) filters.set("process", process);
  if (availability) filters.set("availability", availability);
  const switchPath = filters.size ? `/products?${filters}` : "/products";
  return <SiteShell language={language} path="/products" switchPath={switchPath}>
    <PageHeading title={t("Coffee Products", "የቡና ምርቶች")} description={t("Explore our coffee catalog and ask about current availability.", "የቡና ምርቶቻችንን ይመልከቱ። ስለ ወቅታዊ አቅርቦትም ይጠይቁ።")}/>
    <section className="shell section catalog-section">
      <div className={products?.length ? "catalog-layout" : undefined}>
        {!!products?.length && <form className="catalog-filters form-grid" method="get" action={url} aria-labelledby="catalog-filter-title">
          <h2 id="catalog-filter-title">{t("Filter coffee", "ቡና ያጣሩ")}</h2>
          <label>{t("Search by name, origin or grade", "በስም፣ በመገኛ ወይም በደረጃ ይፈልጉ")}<input type="search" name="q" defaultValue={keyword} maxLength={80}/></label>
          <label>{t("Processing method", "የአዘገጃጀት ዘዴ")}<select name="process" defaultValue={process}>
            <option value="">{t("All methods", "ሁሉም ዘዴዎች")}</option>
            {coffeeProcesses.filter(item => products.some(product => product.processing === item.key)).map(item => <option key={item.key} value={item.key}>{item[language]}</option>)}
          </select></label>
          <label>{t("Availability", "አቅርቦት")}<select name="availability" defaultValue={availability}>
            <option value="">{t("Any availability", "ሁሉም ሁኔታዎች")}</option>
            {lotAvailability.map(item => <option key={item.key} value={item.key}>{item[language]}</option>)}
          </select></label>
          <button type="submit" className="button button-dark">{t("Search", "ፈልግ")}</button>
          {(keyword || process || availability) && <a className="button button-light" href={url}>{t("Clear filters", "ማጣሪያዎችን አጽዳ")}</a>}
        </form>}
        <div className="catalog-results">
          {!!products?.length && <p className="catalog-count">
            {t(`${visible?.length ?? 0} of ${products.length} coffees`, `ከ${products.length} የቡና ምርቶች ${visible?.length ?? 0}`)}
          </p>}
          {visible?.length ? <div className="catalog-grid">{visible.map(product => {
            const photo = productPhoto(product);
            const facts = productSpecifications(product, language);
            const href = sitePath(language, `/products/${product.slug}`);
            return <article className="catalog-card" key={product.slug}>
              <a href={href} tabIndex={-1} aria-hidden="true"><img src={photo.url} alt="" loading="lazy" decoding="async"/></a>
              <div>
                <h2><a href={href}>{t(product.nameEn, product.nameAm)}</a></h2>
                {facts.length > 0 && <dl className="trade-specifications catalog-specifications">{facts.map(fact => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}</dl>}
                <p>{t(product.descriptionEn, product.descriptionAm)}</p>
                <a className="button button-light" href={href} aria-label={t(`View details for ${product.nameEn}`, `የ${product.nameAm} ዝርዝር ይመልከቱ`)}>{t("View details", "ዝርዝሩን ይመልከቱ")}</a>
              </div>
            </article>;
          })}</div> : <div className="section-copy">
            <p>{!products
              ? t("The catalogue is temporarily unavailable.", "ካታሎጉን ለጊዜው ማየት አይቻልም።")
              : products.length
                ? t("No coffee matches these filters.", "ከዚህ ፍለጋ ጋር የሚዛመድ ቡና የለም።")
                : t("The catalogue has no published products at the moment.", "በአሁኑ ጊዜ በካታሎጉ ላይ የታተመ ምርት የለም።")}</p>
            <a className="button button-dark" href={contactPath(language)}>{t("Ask About Coffee", "ስለ ቡና ይጠይቁ")}</a>
          </div>}
        </div>
      </div>
      <aside className="guide-callout">
        <h3>{t("Comparing coffee lots?", "የቡና ሎቶችን እያነጻጸሩ ነው?")}</h3>
        <p>{t("Compare origin, processing method, grade and harvest. Before deciding, ask which lot is currently available and whether a representative sample can be sent.", "መገኛውን፣ አዘገጃጀቱን፣ ደረጃውንና የምርት ወቅቱን ያነጻጽሩ። ከመወሰንዎ በፊት የትኛው ሎት እንዳለና ሎቱን የሚወክል ናሙና መላክ እንደሚቻል ይጠይቁ።")}</p>
        <a href={sitePath(language, "/buyer-guide")}>{t("Read the Buyer Guide", "የገዢ መመሪያውን ያንብቡ")}</a>
      </aside>
    </section>
  </SiteShell>;
}

function ProductDetail({ language, product }: { language: Language; product: Product }) {
  const t = translate(language);
  const photo = productPhoto(product);
  const details = t(product.detailsEn, product.detailsAm);
  const facts = [
    ...productSpecifications(product, language),
    { label: t("Lot reference", "የሎት መለያ"), value: product.lotReference },
    { label: t("Elevation", "ከፍታ"), value: product.altitude },
    { label: t("Tasting notes", "የጣዕም መግለጫ"), value: t(product.cupProfileEn || product.cupProfileAm, product.cupProfileAm || product.cupProfileEn) },
  ].filter(fact => fact.value);
  return <section className="shell section product-detail">
    <nav className="breadcrumb" aria-label={t("Breadcrumb", "የገጽ አቅጣጫ")}><a href={sitePath(language, "/products")}>{t("Products", "ምርቶች")}</a><span aria-hidden="true">/</span><span aria-current="page">{t(product.nameEn, product.nameAm)}</span></nav>
    <div className="split product-layout">
      <figure className="coffee-photo"><img src={photo.url} alt={t(photo.label, photo.labelAm)} fetchPriority="high"/></figure>
      <div className="section-copy">
        <h1>{t(product.nameEn, product.nameAm)}</h1>
        <p>{t(product.descriptionEn, product.descriptionAm)}</p>
        {(facts.length > 0 || details) && <div className="product-spec">
          <h2>{t("Specifications", "የምርት ዝርዝር")}</h2>
          {facts.length > 0 && <dl className="trade-specifications">{facts.map(fact => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}</dl>}
          {details && <p>{details}</p>}
        </div>}
        <div className="inline-actions">
          <a className="button button-dark" href={contactPath(language, { kind: "availability", product: product.slug })}>{t("Ask for Pricing", "ዋጋ ይጠይቁ")}</a>
          <a className="button button-light" href={contactPath(language, { kind: "sample", product: product.slug })}>{t("Request a Sample", "ናሙና ይጠይቁ")}</a>
        </div>
      </div>
    </div>
    <aside className="guide-callout">
      <h2>{t("Before ordering this coffee", "ይህን ቡና ከማዘዝዎ በፊት")}</h2>
      <p>{t("Request the current lot reference, available quantity and quote for your destination. Mention any packaging, grading or quality records you need in your inquiry.", "የወቅቱን ሎት መለያ፣ ያለውን መጠንና ለመዳረሻዎ የሚሰጠውን ዋጋ ይጠይቁ። የሚፈልጉትን ማሸጊያ፣ ደረጃ ወይም የጥራት ማስረጃ በመጠይቁ ይጥቀሱ።")}</p>
      <div className="inline-actions">
        <a href={sitePath(language, "/buyer-guide")}>{t("See the order checklist", "የትዕዛዝ ማረጋገጫ ዝርዝሩን ይመልከቱ")}</a>
        <a href={sitePath(language, "/quality")}>{t("Review quality criteria", "የጥራት መመዘኛዎችን ይመልከቱ")}</a>
      </div>
    </aside>
  </section>;
}

function Services({ language }: { language: Language }) {
  const t = translate(language);
  const cards = [
    { icon: MapPin, title: t("Domestic coffee supply", "የአገር ውስጥ ቡና አቅርቦት"), description: t("Tell us your city, preferred quantity and timing. We can discuss available lots and delivery arrangements.", "ከተማዎን፣ የሚፈልጉትን መጠንና ጊዜ ይግለጹ። ስለሚገኘው ቡናና ስለ ማድረሻ ዝግጅት እንነጋገራለን።"), href: contactPath(language, { market: "domestic", kind: "availability" }), action: t("Ask About Local Supply", "ስለ አገር ውስጥ አቅርቦት ይጠይቁ") },
    { icon: Globe2, title: t("Coffee export inquiries", "የቡና ኤክስፖርት ጥያቄ"), description: t("Share your destination, requested specifications and volume so we can discuss export availability and shipping requirements.", "ስለ ኤክስፖርት አቅርቦትና የጭነት ሁኔታ ለመነጋገር መዳረሻውን፣ የሚፈልጉትን የቡና ዝርዝርና መጠን ይግለጹ።"), href: contactPath(language, { market: "international", kind: "availability" }), action: t("Ask About Exports", "ስለ ኤክስፖርት ይጠይቁ") },
    { icon: Package, title: t("Coffee sample requests", "የቡና ናሙና ጥያቄ"), description: t("Tell us which coffee you want to evaluate. We can confirm sample availability and terms before shipment.", "ለመገምገም የሚፈልጉትን ቡና ይግለጹ። ናሙና መኖሩንና የመላኪያ ሁኔታውን ከመላኩ በፊት እናረጋግጣለን።"), href: contactPath(language, { kind: "sample" }), action: t("Request a Sample", "ናሙና ይጠይቁ") },
  ];
  return <>
    <PageHeading title={t("Buyer Services", "የገዢ አገልግሎቶች")} description={t("Discuss local supply, export orders and coffee samples with our team.", "ስለ አገር ውስጥ አቅርቦት፣ የኤክስፖርት ትዕዛዝና የቡና ናሙና ያነጋግሩን።")}/>
    <section className="shell section">
      <div className="service-grid">{cards.map(({ icon: Icon, ...card }) => <article className="service-card" key={card.title}>
        <Icon size={26}/><h2>{card.title}</h2><p>{card.description}</p><a className="button button-light" href={card.href}>{card.action}</a>
      </article>)}</div>
      <aside className="guide-callout">
        <h3>{t("Planning your shipment?", "ጭነትዎን እያቀዱ ነው?")}</h3>
        <p>{t("Include your preferred delivery window, bag size and any import or inspection documents your buyer requires. Confirm packaging, delivery terms and the document list in the quotation.", "የሚመርጡትን የማድረሻ ጊዜ፣ የከረጢት መጠንና የሚፈለጉ የገቢ ንግድ ወይም የፍተሻ ሰነዶችን ይግለጹ። ማሸጊያውን፣ የማስረከቢያ ውሉንና የሰነዶቹን ዝርዝር በዋጋ ማቅረቢያው ላይ ያረጋግጡ።")}</p>
        <a href={sitePath(language, "/buyer-guide")}>{t("See the export and purchasing checklist", "የኤክስፖርትና ግዢ ማረጋገጫ ዝርዝሩን ይመልከቱ")}</a>
      </aside>
    </section>
  </>;
}

async function Contact({ language, query }: { language: Language; query: Awaited<SectionProps["searchParams"]> }) {
  const t = translate(language);
  const market = query.market && isMarket(query.market) ? query.market : undefined;
  const kind = query.kind && isInquiryKind(query.kind) ? query.kind : undefined;
  const slug = typeof query.product === "string" ? query.product : "";
  const products = await getPublishedProducts() ?? [];
  const product = products.find(item => item.slug === slug);
  const choices = products.map(item => ({
    slug: item.slug,
    label: t(item.nameEn, item.nameAm) + (item.lotReference ? " · " + item.lotReference : ""),
  }));
  const context = { market, kind, product: product?.slug };
  const path = contactPath("en", context);
  return <SiteShell language={language} path="/contact" switchPath={path}>
    <PageHeading title={t("Contact Us", "ያነጋግሩን")} description={t("Send your coffee requirements to Moges Yimer Beyene.", "የሚፈልጉትን የቡና ዓይነትና መጠን ለሞገስ ይመር በየነ ይላኩ።")}>
      <Mail size={25} aria-hidden="true"/>
    </PageHeading>
    <section className="shell section contact-section">
      <InquiryForm language={language} status={query.inquiry} initialMarket={market} initialKind={kind} initialProduct={product?.slug} products={choices}/>
      <section className="buyer-faq" aria-labelledby="buyer-faq-heading">
        <h2 id="buyer-faq-heading">{t("Buyer questions", "የገዢዎች ጥያቄዎች")}</h2>
        <details>
          <summary>{t("How do I ask for a price?", "ዋጋ እንዴት መጠየቅ እችላለሁ?")}</summary>
          <p>{t("Choose Availability and pricing. Include the coffee, quantity and destination if you know them. The team can follow up by email about availability and pricing.", "«አቅርቦትና ዋጋ» የሚለውን ይምረጡ። የሚፈልጉትን ቡና፣ መጠንና መዳረሻ ካወቁ ያካትቱ። ቡድኑ ስለ አቅርቦትና ዋጋ በኢሜይል ምላሽ ይሰጣል።")}</p>
        </details>
        <details>
          <summary>{t("Can I request a sample first?", "መጀመሪያ ናሙና መጠየቅ እችላለሁ?")}</summary>
          <p>{t("Choose Sample request and tell us which coffee you want to evaluate. Sample availability and shipping arrangements are confirmed separately.", "«የናሙና ጥያቄ» የሚለውን ይምረጡና የሚፈልጉትን ቡና ይግለጹ። ናሙና መኖሩና የመላኪያ ሁኔታው ከዚያ ይረጋገጣል።")}</p>
        </details>
        <details>
          <summary>{t("Can I inquire without knowing my order quantity?", "የትዕዛዝ መጠኔን ሳልወስን መጠየቅ እችላለሁ?")}</summary>
          <p>{t("Yes. Leave the quantity blank and use the message to describe what you are looking for.", "አዎ። የመጠን መሙያውን ባዶ ትተው የሚፈልጉትን በመልዕክት ቦታው ላይ ይግለጹ።")}</p>
        </details>
        <details>
          <summary>{t("Is there a minimum order quantity?", "ዝቅተኛ የትዕዛዝ መጠን አለ?")}</summary>
          <p>{t("Share your target volume. Ask about the minimum for that lot and destination when requesting a quotation.", "የሚፈልጉትን መጠን ይግለጹ። ዋጋ ሲጠይቁ ለዚያ ሎትና መዳረሻ የሚፈቀደውን ዝቅተኛ መጠን ይጠይቁ።")}</p>
        </details>
        <details>
          <summary>{t("Which documents should I request for an export order?", "ለኤክስፖርት ትዕዛዝ የትኞቹን ሰነዶች ልጠይቅ?")}</summary>
          <p>{t("Include your destination and any documents your importer requires. The Buyer Guide lists the commercial, transport and quality documents to discuss before confirming an order.", "መዳረሻዎንና አስመጪው የሚጠይቃቸውን ሰነዶች ይግለጹ። ትዕዛዝ ከማጽደቅዎ በፊት መወያየት የሚገባቸውን የንግድ፣ የመጓጓዣና የጥራት ሰነዶች በገዢ መመሪያው ይመልከቱ።")}</p>
        </details>
        <a href={sitePath(language, "/buyer-guide")}>{t("Read the Buyer Guide", "የገዢ መመሪያውን ያንብቡ")}</a>
      </section>
    </section>
  </SiteShell>;
}

export async function ContentPage({ language, params, searchParams }: SectionProps & { language: Language }) {
  const page = resolvePage((await params).section);
  if (!page) notFound();
  if (page.section === "products" && !page.slug) return <Products language={language} query={await searchParams}/>;
  if (page.section === "contact") return <Contact language={language} query={await searchParams}/>;
  if (page.slug) {
    const { product, unavailable } = await lookupProduct(page.slug);
    if (!product && !unavailable) notFound();
    const t = translate(language);
    return <SiteShell language={language} path={page.path}>
      {product ? <ProductDetail language={language} product={product}/> : <PageHeading title={t("Product details temporarily unavailable", "የምርት ዝርዝር ለጊዜው አይገኝም")}/>}
    </SiteShell>;
  }
  if (page.section === "buyer-guide") {
    const t = translate(language);
    return <SiteShell language={language} path={page.path}>
      <PageHeading title={t("Coffee Buyer Guide", "የቡና ገዢ መመሪያ")} description={t("How to request a sample, compare lots and prepare a local or export order.", "ናሙና እንዴት መጠየቅ፣ ሎቶችን ማነጻጸር እና የአገር ውስጥ ወይም የውጭ ትዕዛዝ ማዘጋጀት እንደሚቻል።")}/>
      <BuyerGuide language={language}/>
    </SiteShell>;
  }
  if (page.section === "origins" || page.section === "quality") {
    const t = translate(language);
    const origins = page.section === "origins";
    return <SiteShell language={language} path={page.path}>
      <PageHeading
        title={origins ? t("Coffee Origins", "የቡና መገኛዎች") : t("Coffee Quality", "የቡና ጥራት")}
        description={origins
          ? t("Explore published origins and the coffees associated with them.", "የታተሙትን መገኛዎችና ከነሱ ጋር የተያያዙትን ቡናዎች ይመልከቱ።")
          : t("What to review in a sample, lot specification or quality document.", "በናሙና፣ በሎት ዝርዝር ወይም በጥራት ሰነድ ላይ ምን እንደሚገመገም።")}/>
      {origins ? <CoffeeOrigins language={language}/> : <CoffeeQuality language={language}/>}
    </SiteShell>;
  }
  const Component = page.section === "about" ? About : Services;
  return <SiteShell language={language} path={page.path}><Component language={language}/></SiteShell>;
}
