import { contactPath, sitePath, type Language } from "../lib/coffee";

const steps = [
  {
    title: ["Share your requirements", "የግዢ ፍላጎትዎን ይግለጹ"],
    body: ["Tell us which coffee interests you, your estimated volume, delivery location and target timing. Include your preferred process or grade if you have one.", "የሚፈልጉትን ቡና፣ ግምታዊ መጠን፣ መዳረሻና የግዢ ጊዜ ይግለጹ። የሚመርጡት የአዘገጃጀት ዘዴ ወይም ደረጃ ካለ ያካትቱ።"],
  },
  {
    title: ["Review the lot and sample", "የሎቱን መረጃና ናሙና ይገምግሙ"],
    body: ["Ask which lots are available and request the relevant specifications. If you need a sample, confirm whether it represents the lot quoted and agree on the sample and shipping arrangements.", "የሚገኙትን የቡና ሎቶችና ዝርዝር መረጃቸውን ይጠይቁ። ናሙና ከፈለጉ፣ ዋጋ ከተገለጸለት ሎት ጋር መዛመዱን እና የናሙናውን መላኪያ ዝግጅት ያረጋግጡ።"],
  },
  {
    title: ["Confirm the order in writing", "የትዕዛዙን ውል በጽሑፍ ያረጋግጡ"],
    body: ["Review the lot, quantity, price, packaging, payment terms and delivery schedule. For export inquiries, also agree on the delivery terms and documents needed for the destination.", "የቡናውን ሎት፣ መጠን፣ ዋጋ፣ ማሸጊያ፣ የክፍያ ውልና የማድረሻ ጊዜ ይገምግሙ። ለኤክስፖርት ትዕዛዝ የማስረከቢያ ውሉንና በመዳረሻው የሚፈለጉትን ሰነዶችም ይስማሙ።"],
  },
] as const;

export function BuyingSteps({ language }: { language: Language }) {
  const i = language === "am" ? 1 : 0;
  return <section className="shell section buying-steps" aria-labelledby="buying-steps-title">
    <h2 id="buying-steps-title">{i ? "ከጥያቄ እስከ ትዕዛዝ" : "From inquiry to order"}</h2>
    <ol className="buyer-info-grid">{steps.map((step, index) => <li key={step.title[0]}>
      <span className="buyer-step-number" aria-hidden="true">{index + 1}</span>
      <h3>{step.title[i]}</h3><p>{step.body[i]}</p>
    </li>)}</ol>
  </section>;
}

const tradeTopics = [
  {
    title: ["Lot specifications", "የቡና ሎት ዝርዝር"],
    items: [
      ["Lot reference, origin or processing station, and harvest season", "የሎት መለያ፣ መገኛ ወይም የማቀነባበሪያ ጣቢያ እና የምርት ወቅት"],
      ["Processing method, grade and available quantity", "የአዘገጃጀት ዘዴ፣ ደረጃና ያለው መጠን"],
      ["Cupping notes, moisture readings and quality records where available", "ካለ፣ የጣዕም ግምገማ፣ የእርጥበት መጠንና የጥራት ማስረጃ"],
    ],
  },
  {
    title: ["Quotation and logistics", "የዋጋ ማቅረቢያና የጭነት ዝግጅት"],
    items: [
      ["Price, currency, quote validity and minimum order quantity for the lot", "ዋጋ፣ የገንዘብ ዓይነት፣ የዋጋው የጸናበት ጊዜና የሎቱ ዝቅተኛ የትዕዛዝ መጠን"],
      ["Bag type, net weight and labelling requirements", "የከረጢት ዓይነት፣ የተጣራ ክብደትና የመለያ መስፈርቶች"],
      ["Delivery city or destination port, timetable and applicable delivery terms", "የማድረሻ ከተማ ወይም ወደብ፣ የጊዜ ሰሌዳና የማስረከቢያ ውል"],
    ],
  },
  {
    title: ["Documents to discuss", "መወያየት የሚገባቸው ሰነዶች"],
    items: [
      ["Commercial invoice, packing list and transport documents", "የንግድ ደረሰኝ፣ የማሸጊያ ዝርዝርና የመጓጓዣ ሰነዶች"],
      ["Certificate of origin, plant health or quality documents when applicable", "እንደ አስፈላጊነቱ የምርት መነሻ፣ የዕፅዋት ጤና ወይም የጥራት ማስረጃ"],
      ["Any buyer-specific tests, inspection or certification requirements", "ገዢው የሚጠይቃቸው ልዩ ምርመራዎች፣ ፍተሻዎች ወይም የምስክር ወረቀቶች"],
    ],
  },
] as const;

export function BuyerGuide({ language }: { language: Language }) {
  const i = language === "am" ? 1 : 0;
  return <>
    <BuyingSteps language={language}/>
    <section className="shell section coffee-primer" aria-labelledby="processing-title">
      <h2 id="processing-title">{i ? "የቡና አዘገጃጀትን ማወቅ" : "Understanding coffee processing"}</h2>
      <div className="buyer-info-grid">
        <article>
          <h3>{i ? "በውሃ የታጠበ" : "Washed coffee"}</h3>
          <p>{i ? "የቡናው ውጫዊ ፍሬና ተጣባቂ ሽፋን ከተወገዱ በኋላ ቡናው ይደርቃል።" : "The fruit and sticky layer are removed before the coffee is dried."}</p>
        </article>
        <article>
          <h3>{i ? "በፍሬው የደረቀ" : "Natural coffee"}</h3>
          <p>{i ? "የቡናው ፍሬ ሙሉ ሆኖ ይደርቃል። የደረቀው ውጫዊ ፍሬ ከዚያ ይወገዳል።" : "The whole coffee cherry is dried before the dried fruit is removed."}</p>
        </article>
      </div>
      <p className="trade-note">{i ? "የሚፈልጉትን አዘገጃጀት በመጠይቁ ይግለጹና ለመረጡት ሎት ያረጋግጡ።" : "Mention your preferred process when you inquire, and confirm it for the lot you select."} <a href="https://ico.org/wp-content/uploads/2022/11/CDR2020.pdf">{i ? "የICO የቡና ሪፖርት (PDF)" : "ICO coffee report (PDF)"}</a></p>
    </section>
    <section className="story" aria-labelledby="trade-checklist-title">
      <div className="shell section">
        <h2 id="trade-checklist-title">{i ? "ከግዢ በፊት የሚረጋገጡ ነጥቦች" : "What to confirm before buying"}</h2>
        <div className="buyer-info-grid">{tradeTopics.map(topic => <article key={topic.title[0]}>
          <h3>{topic.title[i]}</h3>
          <ul>{topic.items.map(item => <li key={item[0]}>{item[i]}</li>)}</ul>
        </article>)}</div>
        <p className="trade-note">{i ? "የንግድ ውሎችና የሰነድ መስፈርቶች እንደ ሎቱ፣ ትዕዛዙና መዳረሻው ይለያያሉ።" : "Trade terms and document requirements depend on the lot, order and destination."}</p>
      </div>
    </section>
    <section className="shell section buyer-section home-buyer-banner">
      <h2>{i ? "የቡና ግዢዎን ይጀምሩ" : "Start your coffee inquiry"}</h2>
      <div className="inline-actions">
        <a className="button button-primary" href={contactPath(language, { kind: "availability" })}>{i ? "ዋጋ ይጠይቁ" : "Request a Quote"}</a>
        <a className="button button-light" href={sitePath(language, "/products")}>{i ? "ምርቶችን ይመልከቱ" : "Explore Coffee Products"}</a>
      </div>
    </section>
  </>;
}
