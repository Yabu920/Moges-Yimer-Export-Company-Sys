import type { LocalizedText } from '../types/content';

export interface LegalSection {
  id: string;
  title: LocalizedText;
  body: LocalizedText;
}

export const PRIVACY_POLICY_DRAFT: LegalSection[] = [
  {
    id: 'scope',
    title: { en: '1. Draft Scope & Purpose', am: '1. የረቂቅ ወሰን እና ዓላማ' },
    body: {
      en: 'This document is a preliminary Privacy Policy draft prepared for Moges Yimer Beyene Coffee Exporter. It must be reviewed and approved by the business owner and qualified legal counsel before public launch.',
      am: 'ይህ ሰነድ ለሞገስ ይመር በየነ ቡና ላኪ የተዘጋጀ የግላዊነት ፖሊሲ ረቂቅ ነው። ከህትመት በፊት በባለቤቱ እና በህግ ባለሙያ መገምገም አለበት።',
    },
  },
  {
    id: 'data-collection',
    title: { en: '2. Information Collected (Planned)', am: '2. የሚሰበሰቡ መረጃዎች (የታቀደ)' },
    body: {
      en: 'In Phase 2, inquiry forms validate input strictly in your browser and do not store or transmit personal data. Once Phase 3 backend services are enabled, contact, sample, and quotation forms are intended to collect business contact details such as name, company, email address, country, and inquiry message.',
      am: 'በምዕራፍ 2 ቅጾቹ መረጃውን በብራውዘር ውስጥ ብቻ ያረጋግጣሉ፤ ምንም የግል መረጃ አይቀመጥም። በምዕራፍ 3 የንግድ መገናኛ መረጃዎችን ለመቀበል ታቅዷል።',
    },
  },
  {
    id: 'use-of-data',
    title: { en: '3. How Information Will Be Used', am: '3. መረጃው እንዴት ጥቅም ላይ ይውላል' },
    body: {
      en: 'Once active, submitted inquiry information should be used solely to respond to B2B coffee sourcing requests, coordinate sample dispatches, prepare export quotations, and comply with applicable trade regulations.',
      am: 'አገልግሎቱ ሲነቃ የተላኩ መረጃዎች ለንግድ የቡና ጥያቄዎች ምላሽ ለመስጠት፣ ናሙና ለመላክ እና የዋጋ ግምት ለማዘጋጀት ብቻ ይውላሉ።',
    },
  },
  {
    id: 'retention',
    title: { en: '4. Data Retention & Security', am: '4. የመረጃ ጥበቃ እና ቆይታ' },
    body: {
      en: 'Before enabling live form storage, the business should define clear retention periods, access controls for authorized export staff, backup encryption, and deletion procedures aligned with applicable Ethiopian and international privacy requirements.',
      am: 'ቀጥታ የመረጃ ማስቀመጫ ከመነቃቱ በፊት የመረጃ ቆይታ ጊዜ፣ የመዳረሻ ቁጥጥር እና የደህንነት መርሆዎች በግልጽ መቀመጥ አለባቸው።',
    },
  },
  {
    id: 'cookies',
    title: { en: '5. Local Preferences', am: '5. የቋንቋ ምርጫ ማስቀመጫ' },
    body: {
      en: 'This application uses minimal browser localStorage solely to remember your selected English or Amharic display language. No advertising trackers or third-party analytics cookies are configured in Phase 2.',
      am: 'ይህ መተግበሪያ የመረጡትን የእንግሊዝኛ ወይም የአማርኛ ቋንቋ ለማስታወስ ብቻ መሰረታዊ የብራውዘር ማህደረ ትውስታ ይጠቀማል።',
    },
  },
];

export const TERMS_CONDITIONS_DRAFT: LegalSection[] = [
  {
    id: 'draft-notice',
    title: { en: '1. Draft Status', am: '1. የረቂቅ ሁኔታ' },
    body: {
      en: 'These Terms and Conditions are a preliminary draft prepared for review by Moges Yimer Beyene Coffee Exporter and legal counsel. They do not constitute a binding commercial agreement until formally finalized and published.',
      am: 'እነዚህ ውሎች እና ሁኔታዎች ለግምገማ የተዘጋጁ ረቂቆች ናቸው። በህግ ባለሙያ ተረጋግጠው እስኪታተሙ ድረስ አስገዳጅ የንግድ ውል አይሆኑም።',
    },
  },
  {
    id: 'informational-content',
    title: { en: '2. Informational Website Content', am: '2. የድረ-ገጽ መረጃ ዓላማ' },
    body: {
      en: 'Regional coffee profiles, elevation context, and processing guides on this site are provided for general educational orientation only. They do not represent confirmed real-time stock, guaranteed cup scores, or binding offers to sell.',
      am: 'በዚህ ድረ-ገጽ ላይ የቀረቡ የቡና መገለጫዎች እና መመሪያዎች ለአጠቃላይ ትምህርታዊ መረጃ ብቻ ናቸው፤ የተረጋገጠ ክምችት ወይም አስገዳጅ ሽያጭ አይወክሉም።',
    },
  },
  {
    id: 'commercial-contracts',
    title: { en: '3. Commercial Orders & Export Contracts', am: '3. የንግድ ትዕዛዞች እና ውሎች' },
    body: {
      en: 'All actual green coffee transactions—including pricing, Incoterms, moisture tolerance, quality specifications, packaging, shipment windows, and payment instruments—are governed exclusively by signed written export contracts.',
      am: 'ማንኛውም ትክክለኛ የቡና ሽያጭ (ዋጋ፣ ማሸጊያ፣ ጥራት እና ጭነት ጨምሮ) የሚመራው በተፈረመ የጽሁፍ የኤክስፖርት ውል ብቻ ነው።',
    },
  },
  {
    id: 'photography',
    title: { en: '4. Illustrative Media Notice', am: '4. የምሳሌያዊ ምስሎች ማሳሰቢያ' },
    body: {
      en: 'Photography displayed during Phase 2 is representative/illustrative of Ethiopian coffee agriculture and export processes. Verified photography of company-owned facilities or partner stations will be clearly labeled upon publication.',
      am: 'በምዕራፍ 2 የሚታዩ ምስሎች የኢትዮጵያን የቡና ልማት እና ኤክስፖርት የሚወክሉ ምሳሌያዊ ፎቶዎች ናቸው።',
    },
  },
  {
    id: 'governing-law',
    title: { en: '5. Jurisdiction & Amendments', am: '5. ህጋዊ ስልጣን እና ማሻሻያዎች' },
    body: {
      en: 'Final governing law, dispute resolution terms, and official company registration references must be inserted by legal counsel prior to commercial publication.',
      am: 'የመጨረሻው የህግ ስልጣን፣ የግጭት አፈታት እና የኩባንያ ምዝገባ መረጃዎች ከህትመት በፊት በህግ ባለሙያ መካተት አለባቸው።',
    },
  },
];
