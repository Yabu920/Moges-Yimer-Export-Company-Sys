import { MEDIA } from '../config/media';
import type { LocalizedText } from '../types/content';

export type GalleryCategoryId = 'all' | 'cultivation' | 'processing' | 'quality' | 'export';

export interface GalleryItem {
  id: string;
  categoryId: Exclude<GalleryCategoryId, 'all'>;
  categoryLabel: LocalizedText;
  title: LocalizedText;
  caption: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
}

// Representative/illustrative Ethiopian coffee photography (not claimed as verified company facilities).
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-highland-canopy',
    categoryId: 'cultivation',
    categoryLabel: { en: 'Cultivation', am: 'ልማት' },
    title: { en: 'Highland Forest Shade Canopy', am: 'የከፍተኛ ቦታ የደን ጥላ' },
    caption: {
      en: 'Illustrative image representing traditional shade-grown Ethiopian coffee highland environments.',
      am: 'ባህላዊ የደን ጥላ ቡና ልማትን የሚያሳይ ምሳሌያዊ ምስል።',
    },
    image: MEDIA.heroHighlands,
    imageAlt: {
      en: 'Misty green highland forest with shade-grown coffee trees at dawn',
      am: 'ንጋት ላይ በደን ጥላ ስር ያለ የኢትዮጵያ የቡና እርሻ',
    },
  },
  {
    id: 'gal-ripe-cherries',
    categoryId: 'cultivation',
    categoryLabel: { en: 'Cultivation', am: 'ልማት' },
    title: { en: 'Selective Harvested Cherries', am: 'የተመረጡ ቀይ የቡና ፍሬዎች' },
    caption: {
      en: 'Illustrative image showing freshly gathered ripe red Arabica cherries during harvest season.',
      am: 'በመኸር ወቅት የተሰበሰቡ የበሰሉ ቀይ የአረቢካ ቡና ፍሬዎች (ምሳሌያዊ)።',
    },
    image: MEDIA.redCherries,
    imageAlt: {
      en: 'Deep-crimson ripe Ethiopian Arabica coffee cherries in a woven basket',
      am: 'በቅርጫት የተሰበሰቡ ቀይ የቡና ፍሬዎች',
    },
  },
  {
    id: 'gal-raised-beds',
    categoryId: 'processing',
    categoryLabel: { en: 'Processing', am: 'አዘገጃጀት' },
    title: { en: 'Raised-Bed Sun Drying', am: 'በአልጋ ላይ በፀሐይ ማድረቅ' },
    caption: {
      en: 'Illustrative image of whole coffee cherries drying on elevated mesh beds with hillside airflow.',
      am: 'በአልጋ ላይ የሚደርቁ የቡና ፍሬዎች (ምሳሌያዊ)።',
    },
    image: MEDIA.raisedBeds,
    imageAlt: {
      en: 'Elevated bamboo drying beds carrying red coffee cherries under morning light',
      am: 'በአልጋ ላይ ተዘርግተው የሚደርቁ የቡና ፍሬዎች',
    },
  },
  {
    id: 'gal-washed-beans',
    categoryId: 'quality',
    categoryLabel: { en: 'Quality Review', am: 'የጥራት ምርመራ' },
    title: { en: 'Green Coffee Physical Grading', am: 'የአረንጓዴ ቡና አካላዊ ምደባ' },
    caption: {
      en: 'Illustrative image of uniform washed green Arabica beans prepared in a sample inspection tray.',
      am: 'በናሙና ትሪ ውስጥ የቀረቡ የታጠቡ አረንጓዴ ቡና ፍሬዎች (ምሳሌያዊ)።',
    },
    image: MEDIA.washedGreenBeans,
    imageAlt: {
      en: 'Pale-jade washed Ethiopian green coffee beans in a porcelain tray',
      am: 'በነጭ ትሪ ውስጥ የተዘረጉ አረንጓዴ የቡና ፍሬዎች',
    },
  },
  {
    id: 'gal-cupping-table',
    categoryId: 'quality',
    categoryLabel: { en: 'Quality Review', am: 'የጥራት ምርመራ' },
    title: { en: 'Sensory Cupping Evaluation', am: 'የጣዕም ምርመራ ጠረጴዛ' },
    caption: {
      en: 'Illustrative image representing cupping table setup for pre-shipment quality verification.',
      am: 'ከመላክ በፊት የሚደረግ የጣዕም ምርመራን የሚያሳይ ምሳሌያዊ ምስል።',
    },
    image: MEDIA.cuppingLab,
    imageAlt: {
      en: 'Aligned white ceramic cupping bowls and green coffee trays on a bright table',
      am: 'የተደረደሩ ነጭ የቡና መቅመሻ ስኒዎች እና ናሙናዎች',
    },
  },
  {
    id: 'gal-export-warehouse',
    categoryId: 'export',
    categoryLabel: { en: 'Export Logistics', am: 'የኤክስፖርት ጭነት' },
    title: { en: 'Export Warehouse Preparation', am: 'የኤክስፖርት መጋዘን ዝግጅት' },
    caption: {
      en: 'Illustrative image of stacked burlap jute export sacks prepared for international container loading.',
      am: 'ለዓለም አቀፍ ጭነት የተደረደሩ የቡና ጆንያዎች (ምሳሌያዊ)።',
    },
    image: MEDIA.juteWarehouse,
    imageAlt: {
      en: 'Neatly stacked burlap jute coffee export sacks inside a ventilated warehouse',
      am: 'በንጹህ መጋዘን የተደረደሩ የኤክስፖርት ቡና ጆንያዎች',
    },
  },
];

export type FaqCategoryId = 'all' | 'sourcing' | 'samples' | 'shipping' | 'documentation';

export interface FaqItem {
  id: string;
  categoryId: Exclude<FaqCategoryId, 'all'>;
  categoryLabel: LocalizedText;
  question: LocalizedText;
  answer: LocalizedText;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-coffee-types',
    categoryId: 'sourcing',
    categoryLabel: { en: 'Sourcing & Coffee', am: 'አቅርቦት እና ቡና' },
    question: {
      en: 'Are the coffees shown on the website live inventory?',
      am: 'በድረ-ገጹ ላይ የሚታዩት ቡናዎች ወቅታዊ ክምችት ናቸው?',
    },
    answer: {
      en: 'No. During Phase 2, the catalog presents educational Ethiopian regional coffee profiles so buyers can compare washed and natural styles. Actual available harvest lots, prices, and volumes are confirmed directly during active inquiry.',
      am: 'አይደለም። በምዕራፍ 2 ላይ የቀረቡት ትምህርታዊ የክልል መገለጫዎች ናቸው። ትክክለኛው ወቅታዊ ክምችት፣ ዋጋ እና መጠን በቀጥታ በጥያቄ ይረጋገጣል።',
    },
  },
  {
    id: 'faq-regions',
    categoryId: 'sourcing',
    categoryLabel: { en: 'Sourcing & Coffee', am: 'አቅርቦት እና ቡና' },
    question: {
      en: 'Which Ethiopian coffee-growing regions are featured?',
      am: 'የትኞቹ የኢትዮጵያ የቡና መገኛ አካባቢዎች ይቀርባሉ?',
    },
    answer: {
      en: 'Our regional reference profiles highlight Southwestern Ethiopia, Yirgacheffe, Guji, and Sidama across both washed and sun-dried natural preparation methods.',
      am: 'የመገኛ መገለጫዎቻችን ደቡብ ምዕራብ ኢትዮጵያን፣ ይርጋጨፌን፣ ጉጂን እና ሲዳማን በታጠበ እና በተፈጥሮ ዘዴ ያካትታሉ።',
    },
  },
  {
    id: 'faq-sample-process',
    categoryId: 'samples',
    categoryLabel: { en: 'Samples & Evaluation', am: 'ናሙና እና ግምገማ' },
    question: {
      en: 'How does green coffee sample evaluation typically work?',
      am: 'የአረንጓዴ ቡና ናሙና ግምገማ በተለምዶ እንዴት ይከናወናል?',
    },
    answer: {
      en: 'Buyers share target origin, processing preference, and courier destination. Once confirmed during active offer periods, green coffee samples are dispatched for cupping and roast evaluation prior to contract commitment.',
      am: 'ገዢዎች የሚፈልጉትን መገኛ፣ አዘገጃጀት እና የማድረሻ አድራሻ ያጋራሉ። በንቁ የምርት ወቅት ናሙናዎች ለጣዕም ምርመራ ይላካሉ።',
    },
  },
  {
    id: 'faq-pss',
    categoryId: 'samples',
    categoryLabel: { en: 'Samples & Evaluation', am: 'ናሙና እና ግምገማ' },
    question: {
      en: 'What is the difference between an offer sample and a pre-shipment sample?',
      am: 'በአቅርቦት ናሙና እና ከመላክ በፊት ናሙና መካከል ያለው ልዩነት ምንድን ነው?',
    },
    answer: {
      en: 'An offer sample helps you select and contract a coffee style. A pre-shipment sample (PSS) is drawn from the final milled export lot before container stuffing so your QA team can verify consistency.',
      am: 'የአቅርቦት ናሙና ምርትን ለመምረጥ ይረዳል፤ ከመላክ በፊት የሚላክ ናሙና (PSS) ግን ከመጫኑ በፊት የተዘጋጀው ምርት ወጥነት እንዲረጋገጥ ይረዳል።',
    },
  },
  {
    id: 'faq-packaging',
    categoryId: 'shipping',
    categoryLabel: { en: 'Packaging & Shipping', am: 'ማሸጊያ እና ጭነት' },
    question: {
      en: 'What export packaging options are commonly used for Ethiopian green coffee?',
      am: 'ለኢትዮጵያ አረንጓዴ ቡና በተለምዶ ምን ዓይነት የኤክስፖርት ማሸጊያ ጥቅም ላይ ይውላል?',
    },
    answer: {
      en: 'International green coffee shipments commonly use 60 kg jute sacks with protective hermetic inner liners (such as GrainPro-style barrier liners). Alternative carton or vacuum-pack arrangements depend on order terms and milling availability.',
      am: 'ዓለም አቀፍ ጭነቶች በተለምዶ እርጥበትን በሚከላከል ውስጣዊ ላስቲክ የታገዙ 60 ኪሎ ግራም የጆንያ ከረጢቶችን ይጠቀማሉ።',
    },
  },
  {
    id: 'faq-incoterms',
    categoryId: 'shipping',
    categoryLabel: { en: 'Packaging & Shipping', am: 'ማሸጊያ እና ጭነት' },
    question: {
      en: 'Which shipping terms and ports are standard?',
      am: 'የትኞቹ የጭነት ውሎች እና ወደቦች የተለመዱ ናቸው?',
    },
    answer: {
      en: 'Ethiopian maritime coffee exports typically depart via the Port of Djibouti under standard commercial terms such as FOB Djibouti or CIF destination port, depending on buyer preference and logistics agreements.',
      am: 'የኢትዮጵያ የቡና ኤክስፖርት በተለምዶ በጅቡቲ ወደብ በኩል በFOB ወይም CIF ውሎች ይከናወናል።',
    },
  },
  {
    id: 'faq-documents',
    categoryId: 'documentation',
    categoryLabel: { en: 'Documentation', am: 'ሰነዶች' },
    question: {
      en: 'Which export documents accompany an international coffee shipment?',
      am: 'ከዓለም አቀፍ የቡና ጭነት ጋር ምን ዓይነት ሰነዶች ይላካሉ?',
    },
    answer: {
      en: 'Standard documentation typically includes a commercial invoice, packing list, Certificate of Origin, Phytosanitary Certificate, weight and quality documentation, and Bill of Lading. Exact requirements vary by destination country.',
      am: 'መደበኛ ሰነዶች የንግድ ደረሰኝ፣ የማሸጊያ ዝርዝር፣ የመገኛ ምስክር ወረቀት፣ የእፅዋት ጤና ሰነድ እና የጭነት ሰነድ ያካትታሉ።',
    },
  },
  {
    id: 'faq-form-submission',
    categoryId: 'documentation',
    categoryLabel: { en: 'Documentation', am: 'ሰነዶች' },
    question: {
      en: 'Are online quote and sample forms active right now?',
      am: 'የመስመር ላይ የዋጋ እና የናሙና ጥያቄ ቅጾች አሁን ንቁ ናቸው?',
    },
    answer: {
      en: 'In Phase 2, all forms provide full client-side validation to verify required details, but live server submission, database storage, and email notifications are intentionally disabled until Phase 3.',
      am: 'በምዕራፍ 2 ቅጾቹ ሙሉ የመረጃ ማረጋገጫ አላቸው፤ ነገር ግን ዳታቤዝ ማስቀመጥ እና ኢሜይል መላክ በምዕራፍ 3 ይነቃሉ።',
    },
  },
];
