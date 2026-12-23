import { MEDIA } from '../config/media';
import type {
  ArticlePreview,
  CoffeeOffering,
  JourneyStage,
  OriginRegion,
  ServiceItem,
  SustainabilityPillar,
} from '../types/content';

export const TRUST_PRINCIPLES = [
  {
    id: 'origin',
    eyebrow: { en: 'Origin Heritage', am: 'የመገኛ ቅርስ' },
    title: { en: 'Direct Ethiopian Sourcing', am: 'ቀጥተኛ የኢትዮጵያ አቅርቦት' },
    description: {
      en: 'Focused on traceable Arabica coffees from Ethiopia’s southwestern and southern highlands.',
      am: 'ከኢትዮጵያ ደቡብ ምዕራብ እና ደቡባዊ ከፍተኛ ቦታዎች የሚመጡ ሊከታተሉ የሚችሉ አረቢካ ቡናዎች።',
    },
  },
  {
    id: 'traceability',
    eyebrow: { en: 'Lot Integrity', am: 'የምርት ክትትል' },
    title: { en: 'Station-Level Separation', am: 'በጣቢያ ደረጃ መለያየት' },
    description: {
      en: 'Washed and natural lots handled separately from cherry reception through export milling.',
      am: 'የታጠቡና የተፈጥሮ ቡናዎች ከመቀበያ ጀምሮ እስከ ኤክስፖርት ዝግጅት ድረስ ተለይተው ይያዛሉ።',
    },
  },
  {
    id: 'quality',
    eyebrow: { en: 'Quality Discipline', am: 'የጥራት ቁጥጥር' },
    title: { en: 'Physical & Sensory Review', am: 'አካላዊ እና የጣዕም ምርመራ' },
    description: {
      en: 'Pre-shipment evaluation covering moisture balance, screen grading, and clean cup character.',
      am: 'ከመላክ በፊት የእርጥበት መጠን፣ የፍሬ መጠን እና የጣዕም ጥራት ምርመራ ይካሄዳል።',
    },
  },
  {
    id: 'fulfillment',
    eyebrow: { en: 'Global Trade', am: 'ዓለም አቀፍ ንግድ' },
    title: { en: 'Roaster & Importer Support', am: 'ለገዢዎች የተሟላ ድጋፍ' },
    description: {
      en: 'Sample dispatch, export documentation preparation, and sea-freight coordination via Djibouti.',
      am: 'የናሙና መላክ፣ የኤክስፖርት ሰነድ ዝግጅት እና በጅቡቲ ወደብ የጭነት ቅንጅት።',
    },
  },
] as const;

export const FEATURED_COFFEES: CoffeeOffering[] = [
  {
    id: 'washed-yirgacheffe',
    slug: 'yirgacheffe-washed-style',
    region: { en: 'Yirgacheffe Region', am: 'ይርጋጨፌ አካባቢ' },
    title: { en: 'Washed Highland Arabica', am: 'የታጠበ የከፍተኛ ቦታ አረቢካ' },
    process: { en: 'Washed', am: 'የታጠበ' },
    elevationRange: 'Highland grown',
    profileDescription: {
      en: 'Classic regional profile characterized by crisp citrus acidity, delicate floral aromatics, and tea-like clarity. Current harvest specifications are shared upon inquiry.',
      am: 'በንጹህ የሎሚ አሲድነት፣ የአበባ መዓዛ እና ግልጽ ጣዕም የሚታወቅ የአካባቢው መገለጫ። ወቅታዊ ዝርዝር መረጃ በጥያቄ ይቀርባል።',
    },
    availabilityLabel: { en: 'Spec sheet on request', am: 'ዝርዝር መረጃ በጥያቄ' },
    image: MEDIA.washedGreenBeans,
    imageAlt: {
      en: 'Uniform pale-jade washed Ethiopian green Arabica coffee beans in a porcelain grading tray',
      am: 'በነጭ ትሪ ውስጥ የተዘረጉ የታጠቡ የኢትዮጵያ አረንጓዴ አረቢካ ቡና ፍሬዎች',
    },
  },
  {
    id: 'natural-guji',
    slug: 'guji-natural-style',
    region: { en: 'Guji Highlands', am: 'ጉጂ ከፍተኛ ቦታ' },
    title: { en: 'Sun-Dried Natural Arabica', am: 'በፀሐይ የደረቀ የተፈጥሮ አረቢካ' },
    process: { en: 'Natural', am: 'ተፈጥሯዊ' },
    elevationRange: 'Highland grown',
    profileDescription: {
      en: 'Slow-dried whole cherries on raised beds develop layered stone-fruit sweetness, berry aromatics, and syrupy balance suited for filter and espresso programs.',
      am: 'ሙሉ ፍሬዎች በአልጋ ላይ ቀስ ብለው በመድረቃቸው የፍራፍሬ ጣፋጭነት እና ሚዛናዊ ውፍረት ያስገኛሉ።',
    },
    availabilityLabel: { en: 'Spec sheet on request', am: 'ዝርዝር መረጃ በጥያቄ' },
    image: MEDIA.raisedBeds,
    imageAlt: {
      en: 'Whole ripe Ethiopian coffee cherries drying evenly across raised bamboo beds in morning sunlight',
      am: 'በኢትዮጵያ ከፍተኛ ቦታዎች በአልጋ ላይ የሚደርቁ ቀይ የቡና ፍሬዎች',
    },
  },
  {
    id: 'southwest-washed-natural',
    slug: 'southwestern-forest-arabica',
    region: { en: 'Southwestern Ethiopia', am: 'ደቡብ ምዕራብ ኢትዮጵያ' },
    title: { en: 'Forest-Shade Arabica Offerings', am: 'የደን ጥላ አረቢካ ቡና' },
    process: { en: 'Washed & Natural', am: 'የታጠበ እና ተፈጥሯዊ' },
    elevationRange: 'Highland forest',
    profileDescription: {
      en: 'Grown beneath native shade canopy in Ethiopia’s historic southwestern coffee belt, prized for rounded sweetness, gentle spice, and versatile roast balance.',
      am: 'በደቡብ ምዕራብ ኢትዮጵያ የደን ጥላ ስር የሚበቅል፣ ሚዛናዊ ጣፋጭነት እና የቅመም መዓዛ ያለው ቡና።',
    },
    availabilityLabel: { en: 'Spec sheet on request', am: 'ዝርዝር መረጃ በጥያቄ' },
    image: MEDIA.redCherries,
    imageAlt: {
      en: 'Freshly harvested deep-crimson Ethiopian Arabica coffee cherries in a woven basket',
      am: 'በቅርጫት የተሰበሰቡ የበሰሉ ቀይ የኢትዮጵያ አረቢካ ቡና ፍሬዎች',
    },
  },
];

export const ORIGIN_REGIONS: OriginRegion[] = [
  {
    id: 'southwest',
    name: { en: 'Southwestern Ethiopia', am: 'ደቡብ ምዕራብ ኢትዮጵያ' },
    shortLabel: { en: 'Southwest', am: 'ደቡብ ምዕራብ' },
    elevationRange: 'Forest highlands',
    harvestWindow: { en: 'Late autumn – winter', am: 'መጸው – በጋ' },
    processingStyles: { en: 'Washed & Natural', am: 'የታጠበ እና ተፈጥሯዊ' },
    sensoryProfile: {
      en: 'Balanced sweetness, warm spice, sweet citrus, rounded body.',
      am: 'ሚዛናዊ ጣፋጭነት፣ ሞቅ ያለ ቅመም እና የሎሚ መዓዛ።',
    },
    description: {
      en: 'A foundational region for shade-grown Ethiopian Arabica. Native canopy forests moderate temperature swings, encouraging slow cherry maturation and classic cup harmony.',
      am: 'በደን ጥላ ስር ለሚበቅል የኢትዮጵያ አረቢካ ቡና ቁልፍ መገኛ አካባቢ። የተፈጥሮ ዛፎች የሙቀት መጠንን በመጠበቅ ቡናው በዝግታ እንዲበስል ያደርጋሉ።',
    },
    mapX: 128,
    mapY: 196,
    labelX: 112,
    labelY: 220,
    textAnchor: 'middle',
  },
  {
    id: 'sidama',
    name: { en: 'Sidama Highlands', am: 'ሲዳማ' },
    shortLabel: { en: 'Sidama', am: 'ሲዳማ' },
    elevationRange: 'Southern highlands',
    harvestWindow: { en: 'Late autumn – early winter', am: 'ጥቅምት – ታህሳስ' },
    processingStyles: { en: 'Washed & Natural', am: 'የታጠበ እና ተፈጥሯዊ' },
    sensoryProfile: {
      en: 'Bright mandarin, crisp citrus sweetness, smooth clean finish.',
      am: 'ብሩህ የመንደሪን እና የሎሚ ጣፋጭነት ከንጹህ ማጠናቀቂያ ጋር።',
    },
    description: {
      en: 'Known for fertile highland soils and smallholder garden cultivation, Sidama coffees consistently bring structured brightness and approachable sweetness for specialty blends and single origins.',
      am: 'በለም መሬቱ እና በአነስተኛ አርሶ አደር የጓሮ እርሻው የሚታወቀው ሲዳማ፣ ግልጽ ጣፋጭነት እና ጥሩ መዋቅር ያለው ቡና ያስገኛል።',
    },
    mapX: 194,
    mapY: 214,
    labelX: 210,
    labelY: 212,
    textAnchor: 'start',
  },
  {
    id: 'yirgacheffe',
    name: { en: 'Yirgacheffe', am: 'ይርጋጨፌ' },
    shortLabel: { en: 'Yirgacheffe', am: 'ይርጋጨፌ' },
    elevationRange: 'Upper southern belt',
    harvestWindow: { en: 'Late autumn – winter', am: 'ጥቅምት – ጥር' },
    processingStyles: { en: 'Primarily Washed & Natural', am: 'በዋናነት የታጠበ እና ተፈጥሯዊ' },
    sensoryProfile: {
      en: 'Floral aromatics, citrus zest, delicate tea-like structure.',
      am: 'የአበባ መዓዛ፣ የሎሚ ልጣጭ እና የሻይ መሰል ቀላል መዋቅር።',
    },
    description: {
      en: 'Internationally recognized for high-grown washed and natural Arabica lots offering vibrant floral aromatics and sparkling clarity valued by specialty filter roasters.',
      am: 'በዓለም አቀፍ ደረጃ በከፍተኛ የአበባ መዓዛው እና ግልጽ ጣዕሙ የሚታወቅ የኢትዮጵያ ቡና መገኛ።',
    },
    mapX: 184,
    mapY: 244,
    labelX: 168,
    labelY: 256,
    textAnchor: 'end',
  },
  {
    id: 'guji',
    name: { en: 'Guji Zone', am: 'ጉጂ' },
    shortLabel: { en: 'Guji', am: 'ጉጂ' },
    elevationRange: 'Elevated red-clay ridges',
    harvestWindow: { en: 'Late autumn – winter', am: 'ጥቅምት – ጥር' },
    processingStyles: { en: 'Natural & Washed', am: 'ተፈጥሯዊ እና የታጠበ' },
    sensoryProfile: {
      en: 'Stone fruit, wild berry aromatics, cocoa sweetness, lively acidity.',
      am: 'የፍራፍሬ እና የቤሪ መዓዛ፣ የኮኮዋ ጣፋጭነት እና ንቁ አሲድነት።',
    },
    description: {
      en: 'High-altitude microclimates and mineral-rich highland soils enable Guji producers to craft expressive sun-dried naturals and crisp, aromatic washed coffees.',
      am: 'ከፍተኛ የአየር ንብረት እና ለም ቀይ አፈር ለጉጂ አምራቾች ጥሩ መዓዛ ያላቸውን የተፈጥሮ እና የታጠቡ ቡናዎች ለማዘጋጀት ያስችላል።',
    },
    mapX: 222,
    mapY: 256,
    labelX: 238,
    labelY: 262,
    textAnchor: 'start',
  },
];

export const BUYER_JOURNEY_STAGES: JourneyStage[] = [
  {
    id: 'cultivation',
    stepNumber: '01',
    label: { en: 'Cultivation', am: 'ልማት' },
    eyebrow: { en: 'Stage 01 · Highland Agroforestry', am: 'ደረጃ 01 · የደን ጥላ ልማት' },
    title: {
      en: 'Shade-Grown Heritage Cultivation',
      am: 'በደን ጥላ ስር የሚደረግ የቡና ልማት',
    },
    description: {
      en: 'Traditional Ethiopian Arabica varieties grow under native canopy shade across highland elevations, supporting slower cherry ripening and balanced natural sweetness.',
      am: 'ባህላዊ የኢትዮጵያ አረቢካ ዝርያዎች በተፈጥሮ የደን ጥላ ስር በከፍተኛ ቦታዎች ይበቅላሉ፤ ይህም ፍሬዎች በዝግታ እንዲበስሉ ያግዛል።',
    },
    image: MEDIA.heroHighlands,
    imageAlt: {
      en: 'Misty Ethiopian highland coffee forest under tall native shade trees',
      am: 'በኢትዮጵያ ከፍተኛ ቦታዎች በደን ጥላ ስር ያለ የቡና እርሻ',
    },
  },
  {
    id: 'harvesting',
    stepNumber: '02',
    label: { en: 'Harvesting', am: 'መሰብሰብ' },
    eyebrow: { en: 'Stage 02 · Selective Picking', am: 'ደረጃ 02 · መርጦ መልቀም' },
    title: {
      en: 'Selective Ripe-Cherry Collection',
      am: 'የበሰሉ ቀይ ፍሬዎችን መርጦ መልቀም',
    },
    description: {
      en: 'Cherries are hand-picked at peak ripeness in multiple passes during the harvest season, followed by visual sorting at reception to maintain clean, uniform lots.',
      am: 'የቡና ፍሬዎች በመኸር ወቅት በበሰሉበት ጊዜ በእጅ ተመርጠው ይለቀማሉ፣ በመቀበያ ቦታም በጥንቃቄ ይለያሉ።',
    },
    image: MEDIA.redCherries,
    imageAlt: {
      en: 'Deep-crimson ripe Ethiopian coffee cherries gathered in a woven harvest basket',
      am: 'በቅርጫት የተሰበሰቡ የበሰሉ ቀይ የቡና ፍሬዎች',
    },
  },
  {
    id: 'processing',
    stepNumber: '03',
    label: { en: 'Processing & Drying', am: 'ማቀነባበር እና ማድረቅ' },
    eyebrow: { en: 'Stage 03 · Wet & Dry Stations', am: 'ደረጃ 03 · የማጠብ እና የማድረቅ ስራ' },
    title: {
      en: 'Washed & Raised-Bed Natural Preparation',
      am: 'የታጠበ እና በአልጋ ላይ የሚደረቅ ተፈጥሯዊ ዝግጅት',
    },
    description: {
      en: 'Depending on the lot profile, cherries are either pulped, fermented, and washed cleanly or dried whole in thin layers on elevated beds with regular hand turning.',
      am: 'እንደ ቡናው ዓይነት ፍሬዎቹ ይታጠባሉ ወይም ሙሉ በሙሉ በአልጋ ላይ በቀጭኑ ተዘርግተው በመደበኛነት እየተገላበጡ ይደርቃሉ።',
    },
    image: MEDIA.raisedBeds,
    imageAlt: {
      en: 'Coffee cherries drying across elevated raised beds overlooking green highlands',
      am: 'በአልጋ ላይ ተዘርግተው የሚደርቁ የቡና ፍሬዎች',
    },
  },
  {
    id: 'evaluation',
    stepNumber: '04',
    label: { en: 'Quality Evaluation', am: 'የጥራት ምርመራ' },
    eyebrow: { en: 'Stage 04 · Grading & Cupping', am: 'ደረጃ 04 · ደረጃ መስጠት እና ጣዕም ምርመራ' },
    title: {
      en: 'Sample Evaluation & Pre-Shipment Review',
      am: 'የናሙና ግምገማ እና ከመላክ በፊት ፍተሻ',
    },
    description: {
      en: 'Before export contracting and container loading, physical green bean grading, moisture checking, and sensory cupping align lot expectations with international roasters.',
      am: 'ከኤክስፖርት ውል እና ጭነት በፊት የአካላዊ ጥራት፣ የእርጥበት መጠን እና የጣዕም ምርመራ ከገዢዎች ፍላጎት ጋር እንዲጣጣም ይደረጋል።',
    },
    image: MEDIA.cuppingLab,
    imageAlt: {
      en: 'White ceramic cupping bowls and green coffee sample trays prepared for sensory evaluation',
      am: 'ለጣዕም ምርመራ የተዘጋጁ የቡና ናሙና ሳህኖች እና ስኒዎች',
    },
  },
  {
    id: 'export',
    stepNumber: '05',
    label: { en: 'Export & Logistics', am: 'ኤክስፖርት እና ትራንስፖርት' },
    eyebrow: { en: 'Stage 05 · International Dispatch', am: 'ደረጃ 05 · ዓለም አቀፍ ጭነት' },
    title: {
      en: 'Protective Packaging & Port Coordination',
      am: 'አስተማማኝ ማሸጊያ እና የወደብ ቅንጅት',
    },
    description: {
      en: 'Milled green coffee is packed for transit—typically in jute export sacks with protective liners—accompanied by required Ethiopian export certificates and shipping schedules.',
      am: 'የተፈጨ አረንጓዴ ቡና በመከላከያ ማሸጊያ እና በጆንያ ተከትቶ ከሚያስፈልጉ የኤክስፖርት ሰነዶች ጋር ለዓለም አቀፍ ጭነት ይዘጋጃል።',
    },
    image: MEDIA.juteWarehouse,
    imageAlt: {
      en: 'Neatly stacked burlap jute green coffee export sacks in a bright ventilated warehouse',
      am: 'በንጹህ መጋዘን ውስጥ በስርዓት የተደረደሩ የቡና ጆንያዎች',
    },
  },
];

export const EXPORT_SERVICES: ServiceItem[] = [
  {
    id: 'sourcing',
    number: '01',
    title: { en: 'Direct Origin Sourcing', am: 'ቀጥተኛ የመገኛ አቅርቦት' },
    description: {
      en: 'Structured procurement across Ethiopia’s recognized highland regions, aligning washed and natural lot profiles with roaster requirements.',
      am: 'በታወቁ የኢትዮጵያ ከፍተኛ አካባቢዎች የገዢዎችን ፍላጎት መሠረት ያደረገ የታጠበ እና የተፈጥሮ ቡና አቅርቦት።',
    },
  },
  {
    id: 'milling-packaging',
    number: '02',
    title: { en: 'Milling & Protective Packaging', am: 'ማበጠር እና ማሸጊያ' },
    description: {
      en: 'Clean dry-milling preparation and export-ready packing options such as jute sacks with hermetic inner liners for moisture protection.',
      am: 'ጥራቱን የጠበቀ ማበጠር እና እርጥበትን በሚከላከል ውስጣዊ ማሸጊያ የተደገፈ የኤክስፖርት ጆንያ ዝግጅት።',
    },
  },
  {
    id: 'documentation',
    number: '03',
    title: { en: 'Export Compliance & Documentation', am: 'የኤክስፖርት ሰነዶች ዝግጅት' },
    description: {
      en: 'Coordinated preparation of standard Ethiopian export paperwork, including certificates of origin, phytosanitary records, and shipping documents.',
      am: 'የመገኛ ምስክር ወረቀት፣ የእፅዋት ጤና ሰነድ እና የጭነት ሰነዶችን ጨምሮ መደበኛ የኤክስፖርት ዝግጅት።',
    },
  },
  {
    id: 'logistics',
    number: '04',
    title: { en: 'Sample Dispatch & Freight Coordination', am: 'የናሙና መላክ እና የጭነት ቅንጅት' },
    description: {
      en: 'Air-courier sample coordination for cupping approval followed by container booking and inland-to-port logistics via the Djibouti corridor.',
      am: 'ለጣዕም ምርመራ በአየር ናሙና መላክ እና በጅቡቲ መስመር የኮንቴይነር ጭነት ቅንጅት።',
    },
  },
];

export const SUSTAINABILITY_PILLARS: SustainabilityPillar[] = [
  {
    id: 'canopy',
    number: '01',
    title: { en: 'Forest Canopy Stewardship', am: 'የደን ጥላ ጥበቃ' },
    description: {
      en: 'Valuing traditional shade-grown coffee systems that support soil stability, biodiversity, and healthier highland ecosystems.',
      am: 'የአፈር መሸርሸርን የሚከላከሉ እና ብዝሃ-ህይወትን የሚጠብቁ ባህላዊ የደን ጥላ ቡና ስርዓቶችን መደገፍ።',
    },
  },
  {
    id: 'water',
    number: '02',
    title: { en: 'Thoughtful Water Use', am: 'ኃላፊነት ያለው የውሃ አጠቃቀም' },
    description: {
      en: 'Prioritizing careful water management during wet processing and clean separation of drying areas to safeguard surrounding watersheds.',
      am: 'በእርጥብ ማቀነባበሪያ ጊዜ ውሃን በቁጠባ እና በጥንቃቄ መጠቀምን ማበረታታት።',
    },
  },
  {
    id: 'relationships',
    number: '03',
    title: { en: 'Transparent Grower Partnerships', am: 'ግልጽ የአርሶ አደር አጋርነት' },
    description: {
      en: 'Building consistent, respectful multi-harvest trade relationships grounded in quality feedback and shared commercial clarity.',
      am: 'በጥራት ግብረ-መልስ እና በግልጽነት ላይ የተመሠረተ ዘላቂ የንግድ አጋርነት መገንባት።',
    },
  },
];

export const LATEST_ARTICLES: ArticlePreview[] = [
  {
    id: 'harvest-calendar',
    slug: 'understanding-ethiopian-harvest-calendar',
    category: { en: 'Origin Guide', am: 'የመገኛ መመሪያ' },
    readTime: { en: '4 min read', am: 'የ4 ደቂቃ ንባብ' },
    title: {
      en: 'Understanding Ethiopia’s Highland Coffee Harvest Calendar',
      am: 'የኢትዮጵያ ከፍተኛ ቦታዎች የቡና መኸር ወቅት መመሪያ',
    },
    excerpt: {
      en: 'How altitude and regional rainfall shape cherry ripening, sample arrival windows, and fresh-crop planning for roasters.',
      am: 'ከፍታ እና የዝናብ ስርጭት የቡና መብሰያ ጊዜን እና የናሙና መድረሻ ወቅትን እንዴት እንደሚወስኑ።',
    },
    image: MEDIA.redCherries,
    imageAlt: {
      en: 'Ripe crimson Arabica coffee cherries harvested during Ethiopia’s main season',
      am: 'በዋናው የምርት ወቅት የተሰበሰቡ ቀይ የአረቢካ ቡና ፍሬዎች',
    },
  },
  {
    id: 'raised-bed-drying',
    slug: 'raised-bed-drying-washed-natural',
    category: { en: 'Processing', am: 'አዘገጃጀት' },
    readTime: { en: '5 min read', am: 'የ5 ደቂቃ ንባብ' },
    title: {
      en: 'Why Raised-Bed Drying Defines Ethiopian Cup Clarity',
      am: 'በአልጋ ላይ ማድረቅ ለኢትዮጵያ ቡና ግልጽ ጣዕም ያለው ሚና',
    },
    excerpt: {
      en: 'An overview of airflow, layer depth, and steady turning routines across washed parchment and whole-cherry natural drying.',
      am: 'የአየር ዝውውር፣ የንብርብር ውፍረት እና መደበኛ ማገላበጥ በቡና ጥራት ላይ ያለው አስተዋጽኦ።',
    },
    image: MEDIA.raisedBeds,
    imageAlt: {
      en: 'Raised mesh drying beds carrying coffee cherries under clear highland skies',
      am: 'በከፍተኛ ቦታ ፀሐይ ላይ የተዘረጉ የቡና ማድረቂያ አልጋዎች',
    },
  },
  {
    id: 'import-planning',
    slug: 'preparing-first-ethiopian-green-coffee-import',
    category: { en: 'Export Guide', am: 'የኤክስፖርት መመሪያ' },
    readTime: { en: '4 min read', am: 'የ4 ደቂቃ ንባብ' },
    title: {
      en: 'Preparing for Your First Ethiopian Green Coffee Shipment',
      am: 'ለመጀመሪያው የኢትዮጵያ አረንጓዴ ቡና ጭነት ዝግጅት',
    },
    excerpt: {
      en: 'A practical overview from offer sample cupping and contract confirmation through hermetic packing and vessel scheduling.',
      am: 'ከናሙና ጣዕም ምርመራ እና ውል ጀምሮ እስከ ማሸጊያ እና የመርከብ መርሃ-ግብር ያለው ሂደት።',
    },
    image: MEDIA.juteWarehouse,
    imageAlt: {
      en: 'Export sacks of green coffee stacked cleanly inside an airy warehouse',
      am: 'በመጋዘን የተደረደሩ የኤክስፖርት ቡና ጆንያዎች',
    },
  },
];
