import type { NavItem } from '../types/content';

export const PUBLIC_NAV_ITEMS: NavItem[] = [
  {
    id: 'home',
    label: { en: 'Home', am: 'መነሻ' },
    to: '/',
  },
  {
    id: 'about',
    label: { en: 'About Us', am: 'ስለ እኛ' },
    children: [
      {
        label: { en: 'Our Story', am: 'ታሪካችን' },
        description: {
          en: 'Company heritage and sourcing philosophy across Ethiopia.',
          am: 'የኩባንያው ታሪክ እና የኢትዮጵያ የቡና አቅርቦት መርህ።',
        },
        to: '/about/our-story',
      },
      {
        label: { en: 'Our Farm', am: 'እርሻችን' },
        description: {
          en: 'Highland cultivation practices and cherry harvesting.',
          am: 'የከፍተኛ ቦታ ቡና ልማት እና የፍሬ አሰባሰብ ሂደት።',
        },
        to: '/about/our-farm',
      },
      {
        label: { en: 'Sustainability', am: 'ዘላቂነት' },
        description: {
          en: 'Shade canopy care, water stewardship, and grower partnerships.',
          am: 'የደን ጥላ ጥበቃ፣ የውሃ አጠቃቀም እና የአርሶ አደር አጋርነት።',
        },
        to: '/about/sustainability',
      },
    ],
  },
  {
    id: 'coffee',
    label: { en: 'Our Coffee', am: 'ቡናዎቻችን' },
    children: [
      {
        label: { en: 'Coffee Catalog', am: 'የቡና ዝርዝር' },
        description: {
          en: 'Overview of washed and natural Ethiopian Arabica styles.',
          am: 'የታጠቡና የተፈጥሮ የኢትዮጵያ አረቢካ ቡና ዓይነቶች።',
        },
        to: '/coffee/catalog',
      },
      {
        label: { en: 'Coffee Origins', am: 'የቡና መገኛዎች' },
        description: {
          en: 'Southwestern Ethiopia, Yirgacheffe, Guji, and Sidama.',
          am: 'ደቡብ ምዕራብ ኢትዮጵያ፣ ይርጋጨፌ፣ ጉጂ እና ሲዳማ።',
        },
        to: '/coffee/origins',
      },
      {
        label: { en: 'Quality & Processing', am: 'ጥራት እና አዘገጃጀት' },
        description: {
          en: 'Sorting, raised-bed drying, grading, and cupping evaluation.',
          am: 'መለያየት፣ በአልጋ ላይ ማድረቅ እና የጣዕም ምርመራ።',
        },
        to: '/coffee/quality-processing',
      },
    ],
  },
  {
    id: 'services',
    label: { en: 'Services', am: 'አገልግሎቶች' },
    to: '/services',
  },
  {
    id: 'resources',
    label: { en: 'Resources', am: 'መረጃዎች' },
    children: [
      {
        label: { en: 'Gallery', am: 'ማዕከለ-ስዕላት' },
        description: {
          en: 'Field, processing, drying, and warehouse photography.',
          am: 'የእርሻ፣ የማቀነባበሪያ እና የመጋዘን ፎቶዎች።',
        },
        to: '/resources/gallery',
      },
      {
        label: { en: 'Journal & News', am: 'መጽሔት እና ዜና' },
        description: {
          en: 'Seasonal harvest notes and Ethiopian export guides.',
          am: 'የምርት ወቅት ማስታወሻዎች እና የኤክስፖርት መመሪያዎች።',
        },
        to: '/resources/journal',
      },
      {
        label: { en: 'FAQ', am: 'ተደጋጋሚ ጥያቄዎች' },
        description: {
          en: 'Common questions on green coffee samples and shipments.',
          am: 'ስለ አረንጓዴ ቡና ናሙናዎች እና ጭነት የተለመዱ ጥያቄዎች።',
        },
        to: '/resources/faq',
      },
    ],
  },
  {
    id: 'contact',
    label: { en: 'Contact', am: 'ያግኙን' },
    to: '/contact',
  },
];
