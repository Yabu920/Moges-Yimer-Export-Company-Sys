"use client";

import { useState } from "react";
import { Globe2, MapPin } from "lucide-react";
import type { InquiryKind, Language, Market } from "../lib/coffee";

export function InquiryForm({ language, status, initialMarket = "international", initialKind = "availability", initialProduct, products }: {
  language: Language;
  status?: string;
  initialMarket?: Market;
  initialKind?: InquiryKind;
  initialProduct?: string;
  products: { slug: string; label: string }[];
}) {
  const [market, setMarket] = useState<Market>(initialMarket);
  const am = language === "am";
  const t = (en: string, et: string) => am ? et : en;
  const feedback =
    status === "sent" ? t("Your inquiry has been received.", "ጥያቄዎ ደርሶናል።") :
    status === "invalid" ? t("Please check the form and try again.", "ቅጹን ይፈትሹና እንደገና ይሞክሩ።") :
    status === "busy" ? t("Please wait before sending another inquiry.", "ሌላ ጥያቄ ከመላክዎ በፊት ትንሽ ይጠብቁ።") :
    status === "unavailable" ? t("The inquiry service is temporarily unavailable. Please try again later.", "ጥያቄ መላክ ለጊዜው አይቻልም። እባክዎ ቆይተው ይሞክሩ።") : "";
  return <form action="/api/inquiries" method="post" className="inquiry-form" id={feedback ? undefined : "inquire"}>
    <input type="hidden" name="language" value={language}/>
    <fieldset className="buyer-options">
      <legend className="sr-only">{t("Choose your market", "የገበያ ዓይነት ይምረጡ")}</legend>
      <label className="buyer-option">
        <input type="radio" name="market" value="international" checked={market === "international"} onChange={() => setMarket("international")}/>
        <span><Globe2 size={22}/><strong>{t("International buyers", "የውጭ ገዢዎች")}</strong><small>{t("Export availability, samples and shipment needs", "የወጪ ንግድ አቅርቦት፣ ናሙናና የጭነት መረጃ")}</small></span>
      </label>
      <label className="buyer-option">
        <input type="radio" name="market" value="domestic" checked={market === "domestic"} onChange={() => setMarket("domestic")}/>
        <span><MapPin size={22}/><strong>{t("Domestic buyers", "የአገር ውስጥ ገዢዎች")}</strong><small>{t("Local availability, quantities and delivery", "የአገር ውስጥ አቅርቦት፣ መጠንና ማድረሻ")}</small></span>
      </label>
    </fieldset>
    <div className="form-panel" id={feedback ? "inquire" : undefined}>
      <h3>{t("Send a coffee inquiry", "ስለ ቡና ጥያቄ ይላኩ")}</h3>
      {feedback && <p className="form-status" role={status === "sent" ? "status" : "alert"}>{feedback}</p>}
      <div className="form-grid">
        <label>{t("Name", "ስም")}<input name="name" required maxLength={100} autoComplete="name"/></label>
        <label>{t("Email", "ኢሜይል")}<input name="email" type="email" required maxLength={254} autoComplete="email"/></label>
        <label className="wide">{t("Company or roastery (optional)", "ድርጅት ወይም የቡና መቁያ ስም (አማራጭ)")}<input name="company" maxLength={120} autoComplete="organization"/></label>
        <label>{market === "international" ? t("Country or destination port (optional)", "አገር ወይም የመድረሻ ወደብ (አማራጭ)") : t("Delivery city (optional)", "የማድረሻ ከተማ (አማራጭ)")}<input name="destination" maxLength={120}/></label>
        <label>{t("Estimated quantity (optional)", "ግምታዊ መጠን (አማራጭ)")}<input name="quantity" maxLength={60} placeholder={t("e.g. 500 kg or 20 bags", "ለምሳሌ 500 ኪ.ግ. ወይም 20 ከረጢት")}/></label>
        {products.length > 0 && <label className="wide">
          {t("Coffee or lot (optional)", "ቡና ወይም ሎት (አማራጭ)")}
          <select name="product" defaultValue={initialProduct ?? ""}>
            <option value="">{t("Any coffee or not sure yet", "ማንኛውም ቡና ወይም ገና አልወሰንኩም")}</option>
            {products.map(product => <option key={product.slug} value={product.slug}>{product.label}</option>)}
          </select>
        </label>}
        <label className="wide">{t("Inquiry type", "የጥያቄ ዓይነት")}<select name="kind" defaultValue={initialKind}>
          <option value="availability">{t("Availability and pricing", "አቅርቦትና ዋጋ")}</option>
          <option value="sample">{t("Sample request", "የናሙና ጥያቄ")}</option>
          <option value="general">{t("General inquiry", "አጠቃላይ ጥያቄ")}</option>
        </select></label>
        <label className="wide">{t("Message", "መልዕክት")}<textarea name="message" rows={4} required maxLength={2000} placeholder={t("Tell us about your coffee needs or target timing.", "የሚፈልጉትን ቡና ወይም የግዢ ጊዜ ይግለጹ።")}/></label>
      </div>
      <label hidden>Website<input name="website" tabIndex={-1} autoComplete="off"/></label>
      <p className="form-note">{t("We use your contact details to reply to this inquiry.", "የመገኛ መረጃዎን ለዚህ ጥያቄ መልስ ለመስጠት እንጠቀማለን።")}</p>
      <button className="button button-dark" type="submit">{t("Send Inquiry", "ጥያቄ ይላኩ")}</button>
    </div>
  </form>;
}
