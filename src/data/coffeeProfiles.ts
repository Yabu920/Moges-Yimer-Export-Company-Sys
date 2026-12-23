import { MEDIA } from '../config/media';
import type { LocalizedText } from '../types/content';

export type ProcessFilter = 'all' | 'washed' | 'natural' | 'both';
export type RegionFilter = 'all' | 'southwest' | 'yirgacheffe' | 'guji' | 'sidama';

export interface CoffeeProfileRecord {
  id: string;
  slug: string;
  regionId: Exclude<RegionFilter, 'all'>;
  regionName: LocalizedText;
  title: LocalizedText;
  shortTitle: LocalizedText;
  processCategory: Exclude<ProcessFilter, 'all'>;
  processLabel: LocalizedText;
  varietyNotes: LocalizedText;
  altitudeContext: LocalizedText;
  harvestWindow: LocalizedText;
  typicalCupProfile: LocalizedText;
  shortDescription: LocalizedText;
  fullDescription: LocalizedText;
  preparationNotes: LocalizedText;
  packagingGuidance: LocalizedText;
  roastSuitability: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
  recordType: 'regional-reference-profile';
}

// Educational Ethiopian regional coffee profiles structured for future Prisma/CMS migration.
// These are NOT live commercial inventory commitments.
export const COFFEE_PROFILES: CoffeeProfileRecord[] = [
  {
    id: 'yirgacheffe-washed-style',
    slug: 'yirgacheffe-washed-style',
    regionId: 'yirgacheffe',
    regionName: { en: 'Yirgacheffe Region', am: 'ይርጋጨፌ አካባቢ' },
    title: { en: 'Yirgacheffe Washed Arabica Profile', am: 'ይርጋጨፌ የታጠበ አረቢካ መገለጫ' },
    shortTitle: { en: 'Yirgacheffe Washed', am: 'ይርጋጨፌ የታጠበ' },
    processCategory: 'washed',
    processLabel: { en: 'Washed', am: 'የታጠበ' },
    varietyNotes: { en: 'Indigenous Ethiopian heirloom varieties', am: 'ባህላዊ የኢትዮጵያ አረቢካ ዝርያዎች' },
    altitudeContext: { en: 'Highland southern belt', am: 'ደቡባዊ ከፍተኛ ቦታ' },
    harvestWindow: { en: 'Late autumn – winter', am: 'ጥቅምት – ጥር' },
    typicalCupProfile: {
      en: 'Floral aromatics, bright citrus, delicate tea-like body',
      am: 'የአበባ መዓዛ፣ ብሩህ የሎሚ አሲድነት እና ቀላል የሻይ መሰል መዋቅር',
    },
    shortDescription: {
      en: 'Representative washed highland profile celebrated for crisp citrus sweetness, clean floral aromatics, and balanced clarity.',
      am: 'በንጹህ የሎሚ ጣፋጭነት፣ የአበባ መዓዛ እና ግልጽ ጣዕም የሚታወቅ የታጠበ የከፍተኛ ቦታ ቡና መገለጫ።',
    },
    fullDescription: {
      en: 'Yirgacheffe washed Arabica is among the most widely recognized flavor profiles in specialty coffee. Grown on smallholder highland plots and carefully wet-processed, these lots typically highlight expressive jasmine-like aromatics, lively lemon-bergamot acidity, and refined sweetness. This entry serves as an educational reference profile; specific current-crop offer sheets are prepared directly upon buyer inquiry.',
      am: 'የታጠበ የይርጋጨፌ አረቢካ በልዩ ቡና ገበያ ውስጥ እጅግ ከሚታወቁ የጣዕም መገለጫዎች አንዱ ነው። በአነስተኛ ከፍተኛ ቦታ እርሻዎች በቅልጥፍና ታጥቦ የሚዘጋጀው ይህ ቡና የአበባ መዓዛ፣ ብሩህ የሎሚ አሲድነት እና ንጹህ ጣፋጭነት ያሳያል። ይህ መረጃ ትምህርታዊ መገለጫ ሲሆን፣ ወቅታዊ የምርት ዝርዝሮች በጥያቄ ይላካሉ።',
    },
    preparationNotes: {
      en: 'Selective red-cherry picking followed by wet pulping, controlled fermentation, clean water washing, and raised-bed parchment drying.',
      am: 'የበሰሉ ቀይ ፍሬዎችን መርጦ በመልቀም፣ ማጠብ፣ መደበኛ ማብላላት እና በአልጋ ላይ ማድረቅ።',
    },
    packagingGuidance: {
      en: 'Standard export preparation typically uses 60 kg jute sacks with protective hermetic inner liners.',
      am: 'መደበኛው የኤክስፖርት ማሸጊያ እርጥበትን በሚከላከል ውስጣዊ ላስቲክ የታገዘ 60 ኪሎ ግራም ጆንያ ነው።',
    },
    roastSuitability: {
      en: 'Light to light-medium filter and bright single-origin espresso roasts.',
      am: 'ለቀላል እና መካከለኛ የማጣሪያ እና የኤስፕሬሶ ቆይታ ተስማሚ።',
    },
    image: MEDIA.washedGreenBeans,
    imageAlt: {
      en: 'Illustrative photograph of uniform pale-jade washed Ethiopian green coffee beans in a porcelain tray',
      am: 'በነጭ ትሪ ውስጥ የተዘረጉ የታጠቡ አረንጓዴ የኢትዮጵያ ቡና ፍሬዎች (ምሳሌያዊ ፎቶ)',
    },
    recordType: 'regional-reference-profile',
  },
  {
    id: 'guji-natural-style',
    slug: 'guji-natural-style',
    regionId: 'guji',
    regionName: { en: 'Guji Highlands', am: 'ጉጂ ከፍተኛ ቦታ' },
    title: { en: 'Guji Sun-Dried Natural Profile', am: 'ጉጂ የተፈጥሮ አረቢካ መገለጫ' },
    shortTitle: { en: 'Guji Natural', am: 'ጉጂ ተፈጥሯዊ' },
    processCategory: 'natural',
    processLabel: { en: 'Natural', am: 'ተፈጥሯዊ' },
    varietyNotes: { en: 'Regional Ethiopian landrace selections', am: 'የአካባቢው የኢትዮጵያ አረቢካ ዝርያዎች' },
    altitudeContext: { en: 'Elevated red-clay highlands', am: 'ከፍተኛ ቀይ አፈር ተራሮች' },
    harvestWindow: { en: 'Late autumn – winter', am: 'ጥቅምት – ጥር' },
    typicalCupProfile: {
      en: 'Stone fruit sweetness, wild berry aromatics, smooth cocoa finish',
      am: 'የፍራፍሬ ጣፋጭነት፣ የቤሪ መዓዛ እና ለስላሳ የኮኮዋ ማጠናቀቂያ',
    },
    shortDescription: {
      en: 'Slow-dried whole-cherry natural style expressing layered fruit sweetness, soft acidity, and rounded body.',
      am: 'ሙሉ ፍሬዎች በአልጋ ላይ ቀስ ብለው በመድረቃቸው የፍራፍሬ ጣፋጭነት እና ሚዛናዊ ውፍረት የሚያሳይ መገለጫ።',
    },
    fullDescription: {
      en: 'In the Guji Zone, cool night temperatures and mineral-rich highland soils encourage slow maturation of Arabica cherries. When dried whole in thin, regularly turned layers on raised beds, natural Guji profiles tend to showcase vibrant stone fruit, sweet berry notes, and rich body. Specific station lots and moisture records are shared separately during active offer cycles.',
      am: 'በጉጂ ዞን ቀዝቃዛ የሌሊት አየር እና ለም ቀይ አፈር የቡና ፍሬዎች በዝግታ እንዲበስሉ ያግዛሉ። በአልጋ ላይ በቀጭኑ ተዘርግተው ቀስ ብለው ሲደርቁ ጥሩ የፍራፍሬ ጣፋጭነት እና ውፍረት ያስገኛሉ።',
    },
    preparationNotes: {
      en: 'Whole ripe cherries sorted visually prior to slow sun-drying on elevated mesh beds with frequent hand turning.',
      am: 'ሙሉ የበሰሉ ፍሬዎች ተለይተው በአልጋ ላይ በመደበኛነት እየተገላበጡ በፀሐይ ይደርቃሉ።',
    },
    packagingGuidance: {
      en: 'Export packing in lined jute sacks protects aromatic sweetness during maritime transit.',
      am: 'በውስጣዊ መከላከያ የታገዘ ጆንያ በባህር ጉዞ ወቅት መዓዛውን ይጠብቃል።',
    },
    roastSuitability: {
      en: 'Filter pours, omni-roasts, and expressive modern espresso blends.',
      am: 'ለማጣሪያ እና ለዘመናዊ ኤስፕሬሶ ቅይጦች ተስማሚ።',
    },
    image: MEDIA.raisedBeds,
    imageAlt: {
      en: 'Illustrative photograph of whole ripe Ethiopian coffee cherries drying on raised beds',
      am: 'በአልጋ ላይ የሚደርቁ ቀይ የቡና ፍሬዎች (ምሳሌያዊ ፎቶ)',
    },
    recordType: 'regional-reference-profile',
  },
  {
    id: 'southwestern-forest-arabica',
    slug: 'southwestern-forest-arabica',
    regionId: 'southwest',
    regionName: { en: 'Southwestern Ethiopia', am: 'ደቡብ ምዕራብ ኢትዮጵያ' },
    title: { en: 'Southwestern Forest-Shade Arabica', am: 'ደቡብ ምዕራብ የደን ጥላ አረቢካ' },
    shortTitle: { en: 'Southwest Arabica', am: 'ደቡብ ምዕራብ አረቢካ' },
    processCategory: 'both',
    processLabel: { en: 'Washed & Natural', am: 'የታጠበ እና ተፈጥሯዊ' },
    varietyNotes: { en: 'Forest-adapted Ethiopian heirloom lines', am: 'ከደን ስርዓት ጋር የተላመዱ ዝርያዎች' },
    altitudeContext: { en: 'Shade-grown forest highlands', am: 'በደን ጥላ የተሸፈኑ ከፍተኛ ቦታዎች' },
    harvestWindow: { en: 'Late autumn – winter', am: 'መጸው – በጋ' },
    typicalCupProfile: {
      en: 'Balanced sweetness, warm spice, sweet citrus, creamy body',
      am: 'ሚዛናዊ ጣፋጭነት፣ ሞቅ ያለ ቅመም፣ ጣፋጭ ሎሚ እና ለስላሳ ውፍረት',
    },
    shortDescription: {
      en: 'Classic forest-canopy Arabica character prized for approachability, rounded sweetness, and versatile roasting performance.',
      am: 'በደን ጥላ ስር የሚበቅል፣ ሚዛናዊ ጣፋጭነት እና ለተለያዩ ቆይታዎች የሚስማማ የኢትዮጵያ ቡና።',
    },
    fullDescription: {
      en: 'Ethiopia’s southwestern coffee belt—spanning historic forest-growing areas—represents the ecological heartland of Arabica coffee. Grown beneath tall native trees, cherries mature steadily to produce balanced, sweet cups with gentle spice and crisp citrus undertones. Available washed or natural, these profiles integrate seamlessly into both specialty single-origin menus and seasonal blends.',
      am: 'የኢትዮጵያ ደቡብ ምዕራብ የቡና ክልል የአረቢካ ቡና ታሪካዊ እና ተፈጥሯዊ መገኛ ነው። በረጃጅም ዛፎች ጥላ ስር በዝግታ የሚበስሉት ፍሬዎች ሚዛናዊ ጣፋጭነት እና ቀላል ቅመም ያለው ጣዕም ያስገኛሉ።',
    },
    preparationNotes: {
      en: 'Selective picking followed by either wet washing or controlled whole-cherry raised-bed drying depending on buyer specifications.',
      am: 'በገዢው ፍላጎት መሠረት በታጠበ ወይም በተፈጥሮ ዘዴ ይዘጋጃል።',
    },
    packagingGuidance: {
      en: 'Moisture-protected export sacks prepared for consolidated or full-container shipment.',
      am: 'ለአነስተኛ ወይም ለሙሉ ኮንቴይነር ጭነት በመከላከያ ማሸጊያ ይዘጋጃል።',
    },
    roastSuitability: {
      en: 'Well-suited for medium espresso, batch brew, and balanced everyday blends.',
      am: 'ለመካከለኛ ኤስፕሬሶ፣ ማጣሪያ እና ሚዛናዊ ቅይጦች ተስማሚ።',
    },
    image: MEDIA.redCherries,
    imageAlt: {
      en: 'Illustrative photograph of freshly harvested deep-crimson coffee cherries in a woven basket',
      am: 'በቅርጫት የተሰበሰቡ የበሰሉ ቀይ የቡና ፍሬዎች (ምሳሌያዊ ፎቶ)',
    },
    recordType: 'regional-reference-profile',
  },
  {
    id: 'sidama-washed-style',
    slug: 'sidama-washed-style',
    regionId: 'sidama',
    regionName: { en: 'Sidama Highlands', am: 'ሲዳማ ከፍተኛ ቦታ' },
    title: { en: 'Sidama Washed Highland Profile', am: 'ሲዳማ የታጠበ አረቢካ መገለጫ' },
    shortTitle: { en: 'Sidama Washed', am: 'ሲዳማ የታጠበ' },
    processCategory: 'washed',
    processLabel: { en: 'Washed', am: 'የታጠበ' },
    varietyNotes: { en: 'Local Ethiopian Arabica selections', am: 'የአካባቢው የኢትዮጵያ አረቢካ ዝርያዎች' },
    altitudeContext: { en: 'Southern highland plateau', am: 'ደቡባዊ ከፍተኛ መሬት' },
    harvestWindow: { en: 'Late autumn – early winter', am: 'ጥቅምት – ታህሳስ' },
    typicalCupProfile: {
      en: 'Sweet mandarin, gentle lemongrass, crisp cane-sugar finish',
      am: 'ጣፋጭ መንደሪን፣ ቀላል ሎሚ-ሳር እና ንጹህ የስኳር-አገዳ ማጠናቀቂያ',
    },
    shortDescription: {
      en: 'Structured washed profile offering bright mandarin sweetness and clean, repeatable balance across roasting styles.',
      am: 'ብሩህ የመንደሪን ጣፋጭነት እና ንጹህ ሚዛን የሚያሳይ የታጠበ የሲዳማ ቡና መገለጫ።',
    },
    fullDescription: {
      en: 'Sidama’s fertile soils and temperate highland climate support garden-grown Arabica plots alongside partner washing operations. Washed Sidama lots typically strike an inviting harmony between sweet citrus brightness and clean, structured sweetness—making them dependable anchors for specialty filter programs and refined espresso offerings.',
      am: 'የሲዳማ ለም አፈር እና ተስማሚ የከፍተኛ ቦታ አየር ንብረት ለጓሮ እና ለማጠቢያ ጣቢያ ቡናዎች ምቹ ነው። የታጠቡ የሲዳማ ቡናዎች ጣፋጭ የሎሚ ብሩህነት እና ግልጽ ሚዛን ይሰጣሉ።',
    },
    preparationNotes: {
      en: 'Clean pulping and fermentation followed by gradual parchment drying and dry-mill sorting prior to export review.',
      am: 'በንጽህና ታጥቦ እና ተብላልቶ በአልጋ ላይ ከደረቀ በኋላ ተለይቶ ለኤክስፖርት ይዘጋጃል።',
    },
    packagingGuidance: {
      en: 'Packed in export-grade jute bags with protective inner liners upon contract approval.',
      am: 'በውል መሠረት በውስጣዊ መከላከያ የታገዙ የኤክስፖርት ጆንያዎች ይዘጋጃሉ።',
    },
    roastSuitability: {
      en: 'Versatile from light filter pours to medium espresso profiles.',
      am: 'ከቀላል ማጣሪያ እስከ መካከለኛ ኤስፕሬሶ ድረስ ተስማሚ።',
    },
    image: MEDIA.cuppingLab,
    imageAlt: {
      en: 'Illustrative photograph of coffee cupping bowls and green sample trays prepared for sensory review',
      am: 'ለጣዕም ምርመራ የተዘጋጁ የቡና ናሙናዎች (ምሳሌያዊ ፎቶ)',
    },
    recordType: 'regional-reference-profile',
  },
  {
    id: 'sidama-natural-style',
    slug: 'sidama-natural-style',
    regionId: 'sidama',
    regionName: { en: 'Sidama Highlands', am: 'ሲዳማ ከፍተኛ ቦታ' },
    title: { en: 'Sidama Natural Arabica Profile', am: 'ሲዳማ ተፈጥሯዊ አረቢካ መገለጫ' },
    shortTitle: { en: 'Sidama Natural', am: 'ሲዳማ ተፈጥሯዊ' },
    processCategory: 'natural',
    processLabel: { en: 'Natural', am: 'ተፈጥሯዊ' },
    varietyNotes: { en: 'Indigenous southern Ethiopian varieties', am: 'ባህላዊ የደቡብ ኢትዮጵያ ዝርያዎች' },
    altitudeContext: { en: 'Sunlit southern slopes', am: 'ፀሐያማ ደቡባዊ ዳገቶች' },
    harvestWindow: { en: 'Late autumn – early winter', am: 'ጥቅምት – ታህሳስ' },
    typicalCupProfile: {
      en: 'Ripe orchard fruit, milk chocolate, floral honey sweetness',
      am: 'የበሰለ ፍራፍሬ፣ የወተት ቸኮሌት እና የማር ጣፋጭነት',
    },
    shortDescription: {
      en: 'Approachable sun-dried natural style balancing ripe fruit clarity with gentle chocolate sweetness.',
      am: 'የበሰለ ፍራፍሬ ግልጽነትን እና ለስላሳ የቸኮሌት ጣፋጭነትን የሚያዋህድ ተፈጥሯዊ መገለጫ።',
    },
    fullDescription: {
      en: 'When dry-processed slowly under steady highland breezes, Sidama cherries develop lush sweetness without losing structural cleanliness. This reference profile helps roasters compare natural Sidama alongside brighter washed selections and fruit-forward Guji profiles.',
      am: 'በከፍተኛ ቦታ አየር ቀስ ብለው ሲደርቁ የሲዳማ ፍሬዎች ንጹህ መዋቅራቸውን ሳያጡ የበለፀገ ጣፋጭነት ያገኛሉ።',
    },
    preparationNotes: {
      en: 'Hand-sorted ripe cherries laid across raised mesh tables for uniform airflow and gradual moisture reduction.',
      am: 'በእጅ የተመረጡ ፍሬዎች ወጥ የአየር ዝውውር እንዲኖራቸው በአልጋ ላይ ይደርቃሉ።',
    },
    packagingGuidance: {
      en: 'Standard jute export sacks with protective liners to preserve freshness during transit.',
      am: 'በጉዞ ወቅት ጥራቱን የሚጠብቅ የመከላከያ ማሸጊያ ያለው ጆንያ።',
    },
    roastSuitability: {
      en: 'Full-bodied filter, cold brew, and sweet specialty espresso.',
      am: 'ለማጣሪያ፣ ለቀዝቃዛ ቡና እና ለጣፋጭ ኤስፕሬሶ ተስማሚ።',
    },
    image: MEDIA.heroHighlands,
    imageAlt: {
      en: 'Illustrative photograph of misty green Ethiopian highland coffee slopes',
      am: 'በኢትዮጵያ ከፍተኛ ቦታዎች የሚታይ የቡና ደን (ምሳሌያዊ ፎቶ)',
    },
    recordType: 'regional-reference-profile',
  },
  {
    id: 'yirgacheffe-natural-style',
    slug: 'yirgacheffe-natural-style',
    regionId: 'yirgacheffe',
    regionName: { en: 'Yirgacheffe Region', am: 'ይርጋጨፌ አካባቢ' },
    title: { en: 'Yirgacheffe Natural Arabica Profile', am: 'ይርጋጨፌ ተፈጥሯዊ አረቢካ መገለጫ' },
    shortTitle: { en: 'Yirgacheffe Natural', am: 'ይርጋጨፌ ተፈጥሯዊ' },
    processCategory: 'natural',
    processLabel: { en: 'Natural', am: 'ተፈጥሯዊ' },
    varietyNotes: { en: 'Highland Ethiopian heirloom selections', am: 'የከፍተኛ ቦታ ባህላዊ ዝርያዎች' },
    altitudeContext: { en: 'High-elevation southern belt', am: 'ከፍተኛው ደቡባዊ ክልል' },
    harvestWindow: { en: 'Late autumn – winter', am: 'ጥቅምት – ጥር' },
    typicalCupProfile: {
      en: 'Candied citrus, berry blossom, silky lingering finish',
      am: 'ጣፋጭ ሎሚ፣ የቤሪ እና አበባ መዓዛ፣ ለስላሳ ማጠናቀቂያ',
    },
    shortDescription: {
      en: 'Aromatic whole-cherry natural profile combining Yirgacheffe’s signature floral lift with sweet berry richness.',
      am: 'የይርጋጨፌን የአበባ መዓዛ ከቤሪ ጣፋጭነት ጋር የሚያጣምር ተፈጥሯዊ መገለጫ።',
    },
    fullDescription: {
      en: 'Sun-dried natural Yirgacheffe lots pair intense berry aromatics with the region’s recognizable floral clarity. Carefully managed thin-layer drying keeps fermentation clean and balanced, creating sought-after seasonal releases for specialty roasteries.',
      am: 'በፀሐይ የደረቀው የተፈጥሮ ይርጋጨፌ ቡና የቤሪ መዓዛን ከአካባቢው የአበባ ግልጽነት ጋር ያጣምራል።',
    },
    preparationNotes: {
      en: 'Multi-pass cherry selection followed by monitored raised-bed drying and careful hulling before green grading.',
      am: 'በተደጋጋሚ ተመርጠው የተለቀሙ ፍሬዎች በአልጋ ላይ ከደረቁ በኋላ ተፈጭተው ይለያሉ።',
    },
    packagingGuidance: {
      en: 'Hermetic inner liners inside jute bags help safeguard delicate aromatics from harvest through arrival.',
      am: 'ስሱ መዓዛዎችን ለመጠበቅ በውስጣዊ መከላከያ የታገዘ የጆንያ ማሸጊያ።',
    },
    roastSuitability: {
      en: 'Ideal for light filter offerings and aromatic single-origin espresso.',
      am: 'ለቀላል ማጣሪያ እና መዓዛ ያለው ኤስፕሬሶ ተመራጭ።',
    },
    image: MEDIA.juteWarehouse,
    imageAlt: {
      en: 'Illustrative photograph of burlap jute green coffee export sacks in a bright warehouse',
      am: 'በብርሃን መጋዘን የተደረደሩ የኤክስፖርት ቡና ጆንያዎች (ምሳሌያዊ ፎቶ)',
    },
    recordType: 'regional-reference-profile',
  },
];
