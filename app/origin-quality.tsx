import { getPublishedProducts } from "../lib/catalog";
import { contactPath, photos, sitePath, type Language } from "../lib/coffee";

export async function CoffeeOrigins({ language }: { language: Language }) {
  const t = (en: string, am: string) => language === "am" ? am : en;
  const products = await getPublishedProducts();
  const origins = new Map<string, { slug: string; name: string }[]>();
  for (const product of products ?? []) {
    const origin = t(product.originEn || product.originAm, product.originAm || product.originEn).trim();
    if (!origin) continue;
    const entries = origins.get(origin) ?? [];
    entries.push({ slug: product.slug, name: t(product.nameEn, product.nameAm) });
    origins.set(origin, entries);
  }

  return <>
    <section className="shell section split">
      <div className="section-copy">
        <h2>{t("Know where your coffee comes from", "የቡናዎን መገኛ ይወቁ")}</h2>
        <p>{t("Ask for the growing area, harvest and processing location of the coffee you are considering. When reviewing a sample or quotation, check that it carries the same lot reference as the offer.", "ሊገዙት ስላሰቡት ቡና የሚበቅልበትን አካባቢ፣ የምርት ወቅትና የማቀነባበሪያ ቦታ ይጠይቁ። ናሙና ወይም የዋጋ ማቅረቢያ ሲገመግሙ የሎት መለያው ተመሳሳይ መሆኑን ያረጋግጡ።")}</p>
        <a className="button button-dark" href={contactPath(language)}>{t("Ask About a Lot", "ስለ ቡና ሎት ይጠይቁ")}</a>
      </div>
      <figure className="coffee-photo"><img src={photos.yard} alt={t("Raised coffee drying beds", "የቡና ማድረቂያ መደቦች")}/></figure>
    </section>
    <section className="story">
      <div className="shell section coffee-origins">
        <h2>{t("Explore coffee by origin", "ቡናን በመገኛው ይመልከቱ")}</h2>
        {origins.size ? <div className="buyer-info-grid">
          {Array.from(origins, ([origin, entries]) => <article key={origin}>
            <h3>{origin}</h3>
            <ul>{entries.map(entry => <li key={entry.slug}><a href={sitePath(language, `/products/${entry.slug}`)}>{entry.name}</a></li>)}</ul>
          </article>)}
        </div> : <p>{t("Ask us for the origins of the lots currently on offer.", "በአሁኑ ወቅት የሚቀርቡትን የቡና ሎቶች መገኛ ይጠይቁ።")}</p>}
        <a className="button button-light" href={sitePath(language, "/products")}>{t("Browse the Catalogue", "ካታሎጉን ይመልከቱ")}</a>
      </div>
    </section>
  </>;
}

export function CoffeeQuality({ language }: { language: Language }) {
  const t = (en: string, am: string) => language === "am" ? am : en;
  const checks = [
    {
      title: t("Green coffee inspection", "የያልተቆላ ቡና ፍተሻ"),
      text: t("Request the lot grade and, where available, moisture and defect results. Share the limits you use for accepting green coffee.", "የሎቱን ደረጃ፣ ካለም የእርጥበትና የጉድለት ምርመራ ውጤት ይጠይቁ። ቡና ለመቀበል የሚጠቀሙባቸውን የጥራት ገደቦች ይግለጹ።"),
    },
    {
      title: t("Cupping and samples", "የጣዕም ግምገማና ናሙና"),
      text: t("Ask for tasting notes and the evaluation date if available. Confirm whether the sample represents the offered lot and whether you need a separate pre-shipment sample.", "ካለ፣ የጣዕም ማስታወሻና የግምገማ ቀን ይጠይቁ። ናሙናው የቀረበውን ሎት መወከሉንና ከጭነት በፊት ሌላ ናሙና የሚፈልጉ መሆኑን ያረጋግጡ።"),
    },
    {
      title: t("Lot records and certificates", "የሎት ማስረጃና ሰርተፊኬቶች"),
      text: t("Tell us which documents or certifications your business needs. Confirm the scope, validity and applicability to the quoted lot before agreeing to the order.", "ድርጅትዎ የሚፈልጋቸውን ሰነዶችና ሰርተፊኬቶች ይግለጹ። ትዕዛዙን ከማጽደቅዎ በፊት ማስረጃው ምን እንደሚሸፍን፣ ጸንቶ መቆየቱንና ከሎቱ ጋር መዛመዱን ያረጋግጡ።"),
    },
  ];
  return <section className="shell section">
    <div className="split">
      <figure className="coffee-photo"><img src={photos.beans} alt={t("A close-up of green coffee beans", "ያልተቆላ ቡና በቅርብ እይታ")}/></figure>
      <div className="section-copy">
        <h2>{t("Evaluate the coffee before ordering", "ከማዘዝዎ በፊት ቡናውን ይገምግሙ")}</h2>
        <p>{t("Use the specifications, a representative sample and the documents relevant to your order. Reference the same lot in each request so you can compare like for like.", "ከግዢዎ ጋር የሚዛመዱትን የቡና ዝርዝር፣ ሎቱን የሚወክል ናሙናና ሰነዶች ይጠቀሙ። በእያንዳንዱ ጥያቄ ተመሳሳይ የሎት መለያ ይጥቀሱ።")}</p>
        <a className="button button-dark" href={contactPath(language, { kind: "sample" })}>{t("Request a Sample", "ናሙና ይጠይቁ")}</a>
      </div>
    </div>
    <div className="buyer-info-grid">{checks.map(check => <article key={check.title}><h3>{check.title}</h3><p>{check.text}</p></article>)}</div>
  </section>;
}
