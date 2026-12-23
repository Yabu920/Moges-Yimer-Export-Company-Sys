import { MEDIA } from '../config/media';
import type { LocalizedText } from '../types/content';

export type ArticleCategoryId = 'all' | 'origin' | 'processing' | 'export' | 'quality';

export interface ArticleRecord {
  id: string;
  slug: string;
  categoryId: Exclude<ArticleCategoryId, 'all'>;
  categoryLabel: LocalizedText;
  readTime: LocalizedText;
  title: LocalizedText;
  excerpt: LocalizedText;
  sections: Array<{
    heading: LocalizedText;
    body: LocalizedText;
  }>;
  image: string;
  imageAlt: LocalizedText;
}

export const JOURNAL_ARTICLES: ArticleRecord[] = [
  {
    id: 'harvest-calendar',
    slug: 'understanding-ethiopian-harvest-calendar',
    categoryId: 'origin',
    categoryLabel: { en: 'Origin Guide', am: 'የመገኛ መመሪያ' },
    readTime: { en: '4 min read', am: 'የ4 ደቂቃ ንባብ' },
    title: {
      en: 'Understanding Ethiopia’s Highland Coffee Harvest Calendar',
      am: 'የኢትዮጵያ ከፍተኛ ቦታዎች የቡና መኸር ወቅት መመሪያ',
    },
    excerpt: {
      en: 'How altitude and regional rainfall shape cherry ripening, sample arrival windows, and fresh-crop planning for roasters.',
      am: 'ከፍታ እና የዝናብ ስርጭት የቡና መብሰያ ጊዜን እና የናሙና መድረሻ ወቅትን እንዴት እንደሚወስኑ።',
    },
    sections: [
      {
        heading: { en: 'Why timing varies across highlands', am: 'ጊዜ ለምን በየአካባቢው ይለያያል' },
        body: {
          en: 'Ethiopia’s diverse microclimates create rolling harvest rhythms. Lower-elevation areas typically begin cherry picking earlier in the autumn, while higher ridges across Guji, Yirgacheffe, and Sidama ripen gradually into winter.',
          am: 'የኢትዮጵያ ልዩ ልዩ የአየር ንብረቶች የተለያየ የመኸር ጊዜ ይፈጥራሉ። ዝቅተኛ ቦታዎች ቀድመው ሲጀምሩ፣ ከፍተኛ ተራራማ ቦታዎች እስከ በጋ ድረስ ቀስ ብለው ይበስላሉ።',
        },
      },
      {
        heading: { en: 'Planning sample evaluation', am: 'የናሙና ግምገማ እቅድ' },
        body: {
          en: 'International roasters generally begin reviewing fresh-crop offer samples several weeks after drying stabilizes and parchment rests. Communicating target flavor profiles early helps exporters match suitable regional styles promptly.',
          am: 'ዓለም አቀፍ ገዢዎች ቡናው በአግባቡ ከደረቀ እና ካረፈ በኋላ ናሙናዎችን መገምገም ይጀምራሉ። የሚፈልጉትን ጣዕም አስቀድሞ ማሳወቅ ተስማሚ ምርት በፍጥነት ለመምረጥ ያግዛል።',
        },
      },
      {
        heading: { en: 'Balancing freshness and vessel transit', am: 'ትኩስነትን እና የመርከብ ጉዞን ማመጣጠን' },
        body: {
          en: 'Shipping schedules should account for dry-milling queues, pre-shipment sample approval, inland transport to the Port of Djibouti, and destination port clearance. Protective inner liners help preserve sensory clarity throughout transit.',
          am: 'የጭነት መርሃ-ግብር የማበጠር ጊዜን፣ የናሙና ማረጋገጫን እና እስከ ጅቡቲ ወደብ ያለውን ጉዞ ማካተት አለበት።',
        },
      },
    ],
    image: MEDIA.redCherries,
    imageAlt: {
      en: 'Illustrative photograph of ripe crimson Arabica coffee cherries harvested during the main season',
      am: 'በዋናው ወቅት የተሰበሰቡ ቀይ የአረቢካ ቡና ፍሬዎች (ምሳሌያዊ ፎቶ)',
    },
  },
  {
    id: 'raised-bed-drying',
    slug: 'raised-bed-drying-washed-natural',
    categoryId: 'processing',
    categoryLabel: { en: 'Processing', am: 'አዘገጃጀት' },
    readTime: { en: '5 min read', am: 'የ5 ደቂቃ ንባብ' },
    title: {
      en: 'Why Raised-Bed Drying Defines Ethiopian Cup Clarity',
      am: 'በአልጋ ላይ ማድረቅ ለኢትዮጵያ ቡና ግልጽ ጣዕም ያለው ሚና',
    },
    excerpt: {
      en: 'An overview of airflow, layer depth, and steady turning routines across washed parchment and whole-cherry natural drying.',
      am: 'የአየር ዝውውር፣ የንብርብር ውፍረት እና መደበኛ ማገላበጥ በቡና ጥራት ላይ ያለው አስተዋጽኦ።',
    },
    sections: [
      {
        heading: { en: 'Uniform airflow above the ground', am: 'ከመሬት በላይ ወጥ የአየር ዝውውር' },
        body: {
          en: 'Elevating coffee on woven bamboo or wire-mesh tables allows air to circulate underneath as well as across the top surface. This reduces trapped humidity and helps both parchment and whole cherries dry evenly.',
          am: 'ቡናን ከመሬት ከፍ ባሉ አልጋዎች ላይ ማስጣት አየር ከላይም ከታችም እንዲዘዋወር በማድረግ እኩል እንዲደርቅ ያግዛል።',
        },
      },
      {
        heading: { en: 'Layer management and turning', am: 'የንብርብር ውፍረት እና ማገላበጥ' },
        body: {
          en: 'During peak sun hours, thin spreading and frequent turning prevent overheating or uneven fermentation. Covering tables during midday heat or sudden highland rain protects the beans from stress cracking and moisture spikes.',
          am: 'በፀሐይ ሰዓታት በቀጭኑ መዘርጋት እና በተደጋጋሚ ማገላበጥ ከልክ በላይ መሞቅን ይከላከላል።',
        },
      },
      {
        heading: { en: 'Resting before milling', am: 'ከማበጠር በፊት ማሳረፍ' },
        body: {
          en: 'Once target moisture is reached, coffee rests in cool, ventilated storage before hulling. Proper resting stabilizes bean moisture internally and contributes to longer green coffee shelf stability.',
          am: 'ተፈላጊው እርጥበት ላይ ሲደርስ ከመፈጨቱ በፊት በቀዝቃዛ እና አየር በሚዘዋወርበት መጋዘን ማሳረፍ ጥራቱን ያረጋጋል።',
        },
      },
    ],
    image: MEDIA.raisedBeds,
    imageAlt: {
      en: 'Illustrative photograph of raised mesh drying beds holding cherries under clear highland skies',
      am: 'በከፍተኛ ቦታ ፀሐይ ላይ የተዘረጉ የቡና ማድረቂያ አልጋዎች (ምሳሌያዊ ፎቶ)',
    },
  },
  {
    id: 'import-planning',
    slug: 'preparing-first-ethiopian-green-coffee-import',
    categoryId: 'export',
    categoryLabel: { en: 'Export Guide', am: 'የኤክስፖርት መመሪያ' },
    readTime: { en: '4 min read', am: 'የ4 ደቂቃ ንባብ' },
    title: {
      en: 'Preparing for Your First Ethiopian Green Coffee Shipment',
      am: 'ለመጀመሪያው የኢትዮጵያ አረንጓዴ ቡና ጭነት ዝግጅት',
    },
    excerpt: {
      en: 'A practical overview from offer sample cupping and contract confirmation through hermetic packing and vessel scheduling.',
      am: 'ከናሙና ጣዕም ምርመራ እና ውል ጀምሮ እስከ ማሸጊያ እና የመርከብ መርሃ-ግብር ያለው ሂደት።',
    },
    sections: [
      {
        heading: { en: 'Step 1: Align on profile and volume', am: 'ደረጃ 1፡ መገለጫ እና መጠን መወሰን' },
        body: {
          en: 'Begin by clarifying whether your roasting program needs washed clarity, natural fruit expression, or balanced espresso structure—alongside whether you plan a consolidated (LCL) shipment or full container load (FCL).',
          am: 'የቡና ቆይታ ፍላጎትዎ የታጠበ ወይም የተፈጥሮ መሆኑን እና የጭነት መጠንዎን በመለየት ይጀምሩ።',
        },
      },
      {
        heading: { en: 'Step 2: Sample evaluation and contract terms', am: 'ደረጃ 2፡ የናሙና ግምገማ እና ውል' },
        body: {
          en: 'Cupping offer samples establishes sensory expectations prior to contracting. At contract stage, both parties align on Incoterms (such as FOB Djibouti or CIF), packaging format, shipment window, and required import paperwork.',
          am: 'ናሙናውን መቅመስ ከውል በፊት ጥራቱን ያረጋግጣል። በውል ወቅትም የማጓጓዣ ስምምነት፣ ማሸጊያ እና ሰነዶች ይወሰናሉ።',
        },
      },
      {
        heading: { en: 'Step 3: Pre-shipment verification and export documents', am: 'ደረጃ 3፡ ፍተሻ እና የኤክስፖርት ሰነዶች' },
        body: {
          en: 'Standard Ethiopian green coffee shipments are accompanied by commercial invoices, packing lists, certificates of origin, phytosanitary certificates, and bills of lading to ensure smooth destination customs clearance.',
          am: 'መደበኛ የኤክስፖርት ጭነቶች የንግድ ደረሰኝ፣ የመገኛ ምስክር ወረቀት፣ የእፅዋት ጤና ሰነድ እና የጭነት ሰነድ ያካትታሉ።',
        },
      },
    ],
    image: MEDIA.juteWarehouse,
    imageAlt: {
      en: 'Illustrative photograph of export sacks of green coffee stacked cleanly inside a warehouse',
      am: 'በመጋዘን የተደረደሩ የኤክስፖርት ቡና ጆንያዎች (ምሳሌያዊ ፎቶ)',
    },
  },
  {
    id: 'green-grading-and-cupping',
    slug: 'physical-grading-and-sensory-cupping',
    categoryId: 'quality',
    categoryLabel: { en: 'Quality Assurance', am: 'የጥራት ቁጥጥር' },
    readTime: { en: '4 min read', am: 'የ4 ደቂቃ ንባብ' },
    title: {
      en: 'How Physical Grading and Cupping Work Together',
      am: 'አካላዊ ደረጃ ምደባ እና የጣዕም ምርመራ እንዴት ይተባበራሉ',
    },
    excerpt: {
      en: 'Why defect sorting, moisture stability, and blind sensory tables all matter when approving Ethiopian export lots.',
      am: 'እንከን መለየት፣ የእርጥበት መረጋጋት እና የጣዕም ምርመራ ለምን ሁሉም አስፈላጊ እንደሆኑ።',
    },
    sections: [
      {
        heading: { en: 'Beyond the cup score alone', am: 'ከጣዕም ነጥብ ባሻገር' },
        body: {
          en: 'A vibrant cupping table tells only part of the story. Physical assessment confirms bean density, moisture balance, screen uniformity, and freedom from primary defects—all factors that influence roast predictability and shelf life.',
          am: 'አካላዊ ምርመራ የፍሬ ጥንካሬን፣ የእርጥበት መጠንን እና ወጥነትን ያረጋግጣል። እነዚህ ሁሉ የቆይታ ትክክለኛነትን ይወስናሉ።',
        },
      },
      {
        heading: { en: 'Sample consistency before stuffing', am: 'ከመጫን በፊት ወጥነትን ማረጋገጥ' },
        body: {
          en: 'Comparing pre-shipment samples directly against the original approved offer sample helps buyers and exporters confirm that the final milled coffee accurately represents expectations prior to container dispatch.',
          am: 'ከመላክ በፊት የሚላከውን ናሙና ከመጀመሪያው ጋር ማነጻጸር የጥራት ወጥነትን ያረጋግጣል።',
        },
      },
    ],
    image: MEDIA.cuppingLab,
    imageAlt: {
      en: 'Illustrative photograph of ceramic cupping bowls and green coffee sample trays',
      am: 'ለጣዕም ምርመራ የተዘጋጁ የቡና ናሙና ሳህኖች (ምሳሌያዊ ፎቶ)',
    },
  },
];
