// Idempotent Prisma database seed script for Moges Yimer Beyene Coffee Exporter.
// Safe to run repeatedly (`upsert` only). Never seeds hardcoded admin credentials.
// To create the initial Super Admin, run: npm run admin:create

import { PrismaClient, ContentStatus, NavLocation } from '@prisma/client';
import {
  DEFAULT_ROLE_PERMISSIONS,
  PERMISSION_CATALOG,
  ROLE_KEYS,
} from '../server/lib/permissions.ts';
import { resolveNormalizedDatabaseUrl } from '../server/db/client.ts';

const normalizedDbUrl = resolveNormalizedDatabaseUrl();
const prisma = normalizedDbUrl
  ? new PrismaClient({ datasources: { db: { url: normalizedDbUrl } } })
  : new PrismaClient();

async function seedRolesAndPermissions(): Promise<void> {
  for (const perm of PERMISSION_CATALOG) {
    await prisma.permission.upsert({
      where: { key: perm.key },
      update: { module: perm.module, description: perm.description },
      create: {
        key: perm.key,
        module: perm.module,
        description: perm.description,
      },
    });
  }

  const roles = [
    {
      key: ROLE_KEYS.SUPER_ADMIN,
      name: 'Super Admin',
      description: 'Full administrative access including users, roles, security settings, inquiries, and audit logs.',
      isSystem: true,
    },
    {
      key: ROLE_KEYS.CONTENT_MANAGER,
      name: 'Content Manager',
      description: 'Manages website content, coffee catalog, journal, FAQs, and media library. No access to security or privileged user management.',
      isSystem: true,
    },
  ];

  for (const roleData of roles) {
    const role = await prisma.role.upsert({
      where: { key: roleData.key },
      update: { name: roleData.name, description: roleData.description, isSystem: roleData.isSystem },
      create: roleData,
    });

    const permissionKeys = DEFAULT_ROLE_PERMISSIONS[roleData.key];
    for (const permKey of permissionKeys) {
      const permission = await prisma.permission.findUnique({ where: { key: permKey } });
      if (!permission) continue;
      await prisma.rolePermission.upsert({
        where: {
          roleId_permissionId: {
            roleId: role.id,
            permissionId: permission.id,
          },
        },
        update: {},
        create: {
          roleId: role.id,
          permissionId: permission.id,
        },
      });
    }
  }
}

async function seedOriginsAndCategories(): Promise<void> {
  const categories = [
    {
      slug: 'washed-arabica',
      nameEn: 'Washed Arabica',
      nameAm: 'የታጠበ አረቢካ',
      descriptionEn: 'Clean, bright highland profiles prepared through wet-mill fermentation and raised-bed drying.',
      descriptionAm: 'በእርጥብ ማቀነባበሪያ እና በአልጋ ላይ ማድረቅ የተዘጋጁ ጥርት ያሉ ቡናዎች።',
      sortOrder: 1,
    },
    {
      slug: 'natural-arabica',
      nameEn: 'Sun-Dried Natural Arabica',
      nameAm: 'በፀሐይ የደረቀ ተፈጥሯዊ አረቢካ',
      descriptionEn: 'Whole-cherry raised-bed drying emphasizing rounded sweetness and ripe fruit aromatics.',
      descriptionAm: 'ሙሉ ፍሬ በአልጋ ላይ በፀሐይ በማድረቅ የተዘጋጁ ጣፋጭ ቡናዎች።',
      sortOrder: 2,
    },
  ];

  for (const cat of categories) {
    await prisma.coffeeCategory.upsert({
      where: { slug: cat.slug },
      update: { ...cat, status: ContentStatus.PUBLISHED },
      create: { ...cat, status: ContentStatus.PUBLISHED },
    });
  }

  const origins = [
    {
      slug: 'yirgacheffe',
      nameEn: 'Yirgacheffe',
      nameAm: 'ይርጋጨፌ',
      regionGroup: 'Southern Ethiopia',
      elevationText: '1,800 – 2,200 masl',
      harvestWindowEn: 'October – January',
      harvestWindowAm: 'ጥቅምት – ጥር',
      processingStylesEn: 'Washed & Sun-Dried Natural',
      processingStylesAm: 'የታጠበ እና የተፈጥሮ',
      sensoryProfileEn: 'Floral aromatics, citrus acidity, tea-like clarity',
      sensoryProfileAm: 'የአበባ መዓዛ፣ የሎሚ ቅርጽ፣ ጥርት ያለ ጣዕም',
      summaryEn: 'High-altitude smallholder plots producing refined, fragrant Ethiopian Arabica profiles.',
      summaryAm: 'በከፍተኛ ቦታዎች የሚመረት ጥሩ መዓዛ ያለው የኢትዮጵያ አረቢካ ቡና።',
      mapX: 43,
      mapY: 70,
    },
    {
      slug: 'guji',
      nameEn: 'Guji',
      nameAm: 'ጉጂ',
      regionGroup: 'Oromia Highlands',
      elevationText: '1,850 – 2,250 masl',
      harvestWindowEn: 'October – February',
      harvestWindowAm: 'ጥቅምት – የካቲት',
      processingStylesEn: 'Natural & Washed',
      processingStylesAm: 'ተፈጥሯዊ እና የታጠበ',
      sensoryProfileEn: 'Stone fruit, sweet berry complexity, silky body',
      sensoryProfileAm: 'የፍራፍሬ ጣዕም፣ ጣፋጭነት እና ለስላሳ ስሜት',
      summaryEn: 'Diverse highland valleys known for structured sweetness and layered fruit notes.',
      summaryAm: 'በተፈጥሯዊ ጣፋጭነት እና የፍራፍሬ ጣዕም የሚታወቅ ከፍተኛ ቦታ።',
      mapX: 50,
      mapY: 72,
    },
    {
      slug: 'sidama',
      nameEn: 'Sidama',
      nameAm: 'ሲዳማ',
      regionGroup: 'Southern Ethiopia',
      elevationText: '1,700 – 2,150 masl',
      harvestWindowEn: 'October – January',
      harvestWindowAm: 'ጥቅምት – ጥር',
      processingStylesEn: 'Washed & Sun-Dried Natural',
      processingStylesAm: 'የታጠበ እና የተፈጥሮ',
      sensoryProfileEn: 'Balanced sweetness, cocoa, bright orchard fruit',
      sensoryProfileAm: 'ሚዛናዊ ጣፋጭነት፣ ኮኮዋ እና ፍራፍሬ',
      summaryEn: 'Fertile highland microclimates supporting both clean washed and classic natural preparations.',
      summaryAm: 'ለታጠበ እና ለተፈጥሮ ዝግጅት ምቹ የሆነ ለም የቡና አካባቢ።',
      mapX: 45,
      mapY: 63,
    },
    {
      slug: 'southwestern-ethiopia',
      nameEn: 'Southwestern Ethiopia',
      nameAm: 'ደቡብ ምዕራብ ኢትዮጵያ',
      regionGroup: 'Forest Arabica Belt',
      elevationText: '1,550 – 2,000 masl',
      harvestWindowEn: 'September – December',
      harvestWindowAm: 'መስከረም – ታህሳስ',
      processingStylesEn: 'Washed & Natural',
      processingStylesAm: 'የታጠበ እና የተፈጥሮ',
      sensoryProfileEn: 'Honeyed spice, deep chocolate, structured body',
      sensoryProfileAm: 'የማር እና ቅመም መዓዛ፣ ቸኮሌት፣ ሙሉ ጣዕም',
      summaryEn: 'Shade-grown native forest Arabica heritage region with deep biodiversity.',
      summaryAm: 'በተፈጥሮ ደን ጥላ ስር የሚበቅል ጥንታዊ የአረቢካ ቡና መገኛ።',
      mapX: 29,
      mapY: 61,
    },
  ];

  for (const origin of origins) {
    await prisma.coffeeOrigin.upsert({
      where: { slug: origin.slug },
      update: { ...origin, status: ContentStatus.PUBLISHED },
      create: { ...origin, status: ContentStatus.PUBLISHED },
    });
  }
}

async function seedReferenceProducts(): Promise<void> {
  const washedCat = await prisma.coffeeCategory.findUnique({ where: { slug: 'washed-arabica' } });
  const naturalCat = await prisma.coffeeCategory.findUnique({ where: { slug: 'natural-arabica' } });
  const yirg = await prisma.coffeeOrigin.findUnique({ where: { slug: 'yirgacheffe' } });
  const guji = await prisma.coffeeOrigin.findUnique({ where: { slug: 'guji' } });
  const sidama = await prisma.coffeeOrigin.findUnique({ where: { slug: 'sidama' } });
  const southwest = await prisma.coffeeOrigin.findUnique({ where: { slug: 'southwestern-ethiopia' } });

  if (!washedCat || !naturalCat || !yirg || !guji || !sidama || !southwest) return;

  const products = [
    {
      slug: 'yirgacheffe-washed-style',
      categoryId: washedCat.id,
      originId: yirg.id,
      titleEn: 'Yirgacheffe Washed Style (Reference Profile)',
      titleAm: 'ይርጋጨፌ የታጠበ (ማጣቀሻ መገለጫ)',
      shortTitleEn: 'Yirgacheffe Washed',
      shortTitleAm: 'ይርጋጨፌ የታጠበ',
      processType: 'washed',
      processLabelEn: 'Washed',
      processLabelAm: 'የታጠበ',
      elevationText: '1,850 – 2,200 masl',
      varietyText: 'Ethiopian Heirloom Arabica',
      cupProfileEn: 'Jasmine floral, bergamot citrus, clean black tea finish',
      cupProfileAm: 'ጃስሚን አበባ፣ ሲትረስ እና ጥርት ያለ ጣዕም',
      descriptionEn: 'Educational regional reference profile illustrating typical washed Yirgacheffe Arabica characteristics. Current seasonal lot availability is shared upon buyer inquiry.',
      descriptionAm: 'የይርጋጨፌ የታጠበ ቡና መለያ ባህሪያትን የሚያሳይ የማጣቀሻ መገለጫ።',
      isReferenceProfile: true,
      isFeatured: true,
      status: ContentStatus.PUBLISHED,
    },
    {
      slug: 'guji-natural-style',
      categoryId: naturalCat.id,
      originId: guji.id,
      titleEn: 'Guji Sun-Dried Natural Style (Reference Profile)',
      titleAm: 'ጉጂ በፀሐይ የደረቀ ተፈጥሯዊ (ማጣቀሻ)',
      shortTitleEn: 'Guji Natural',
      shortTitleAm: 'ጉጂ ተፈጥሯዊ',
      processType: 'natural',
      processLabelEn: 'Sun-Dried Natural',
      processLabelAm: 'ተፈጥሯዊ',
      elevationText: '1,900 – 2,250 masl',
      varietyText: 'Ethiopian Heirloom Arabica',
      cupProfileEn: 'Ripe peach, wild berry sweetness, lingering cacao',
      cupProfileAm: 'የበሰለ ኮክ፣ የቤሪ ጣፋጭነት እና ኮኮዋ',
      descriptionEn: 'Educational regional reference profile illustrating sun-dried natural Guji Arabica characteristics.',
      descriptionAm: 'የጉጂ ተፈጥሯዊ ቡና መለያ ባህሪያትን የሚያሳይ የማጣቀሻ መገለጫ።',
      isReferenceProfile: true,
      isFeatured: true,
      status: ContentStatus.PUBLISHED,
    },
    {
      slug: 'southwestern-forest-arabica',
      categoryId: washedCat.id,
      originId: southwest.id,
      titleEn: 'Southwestern Forest Arabica (Reference Profile)',
      titleAm: 'ደቡብ ምዕራብ ደን አረቢካ (ማጣቀሻ)',
      shortTitleEn: 'Southwestern Forest',
      shortTitleAm: 'ደቡብ ምዕራብ ደን',
      processType: 'washed-natural',
      processLabelEn: 'Washed & Natural',
      elevationText: '1,550 – 2,000 masl',
      varietyText: 'Forest Heirloom Arabica',
      cupProfileEn: 'Sweet spice, dark chocolate, balanced rounded body',
      cupProfileAm: 'ቅመም፣ ጥቁር ቸኮሌት እና ሚዛናዊ ጣዕም',
      descriptionEn: 'Educational reference profile highlighting shade-grown forest Arabica from Southwestern Ethiopia.',
      descriptionAm: 'ከደቡብ ምዕራብ ኢትዮጵያ የደን ጥላ ስር የሚበቅል የአረቢካ ቡና ማጣቀሻ።',
      isReferenceProfile: true,
      isFeatured: true,
      status: ContentStatus.PUBLISHED,
    },
    {
      slug: 'sidama-washed-style',
      categoryId: washedCat.id,
      originId: sidama.id,
      titleEn: 'Sidama Washed Style (Reference Profile)',
      titleAm: 'ሲዳማ የታጠበ (ማጣቀሻ)',
      shortTitleEn: 'Sidama Washed',
      shortTitleAm: 'ሲዳማ የታጠበ',
      processType: 'washed',
      processLabelEn: 'Washed',
      elevationText: '1,750 – 2,150 masl',
      varietyText: 'Ethiopian Heirloom Arabica',
      cupProfileEn: 'Honeyed sweetness, citrus zest, silky balance',
      cupProfileAm: 'የማር ጣፋጭነት፣ ሲትረስ እና ሚዛናዊነት',
      descriptionEn: 'Educational reference profile representing washed Sidama highland Arabica.',
      descriptionAm: 'የሲዳማ የታጠበ ቡና ማጣቀሻ መገለጫ።',
      isReferenceProfile: true,
      isFeatured: false,
      status: ContentStatus.PUBLISHED,
    },
  ];

  for (const product of products) {
    await prisma.coffeeProduct.upsert({
      where: { slug: product.slug },
      update: product,
      create: { ...product, publishedAt: new Date() },
    });
  }
}

async function seedSiteSettingsAndNavigation(): Promise<void> {
  const settings = [
    {
      key: 'brand.name',
      group: 'company',
      valueJson: { en: 'Moges Yimer Beyene Coffee Exporter', am: 'ሞገስ ይመር በየነ ቡና ላኪ' },
      description: 'Official display name used across public pages and metadata.',
      isPublic: true,
    },
    {
      key: 'brand.tagline',
      group: 'company',
      valueJson: { en: 'Rooted in Ethiopia. Grown for the World.', am: 'ከኢትዮጵያ መገኛ። ለዓለም ገበያ።' },
      description: 'Approved brand tagline.',
      isPublic: true,
    },
    {
      key: 'contact.verified',
      group: 'company',
      valueJson: { verified: false, note: 'Official office address, phone, and email pending owner confirmation.' },
      description: 'Tracks whether public contact details have been verified by the owner.',
      isPublic: true,
    },
    {
      key: 'security.sessionPolicy',
      group: 'security',
      valueJson: { maxAgeHours: 8, maxFailedAttempts: 5, lockoutMinutes: 15, requireStrongPassword: true },
      description: 'Admin session expiration and lockout policy (Super Admin only).',
      isPublic: false,
    },
  ];

  for (const setting of settings) {
    await prisma.siteSetting.upsert({
      where: { key: setting.key },
      update: {
        group: setting.group,
        description: setting.description,
        isPublic: setting.isPublic,
      },
      create: setting,
    });
  }

  const headerExists = await prisma.navigationItem.count({ where: { location: NavLocation.HEADER } });
  if (headerExists === 0) {
    const headerItems = [
      { labelEn: 'Home', labelAm: 'መነሻ', href: '/', sortOrder: 1 },
      { labelEn: 'About Us', labelAm: 'ስለ እኛ', href: '/about/our-story', sortOrder: 2 },
      { labelEn: 'Our Coffee', labelAm: 'ቡናዎቻችን', href: '/coffee/catalog', sortOrder: 3 },
      { labelEn: 'Services', labelAm: 'አገልግሎቶች', href: '/services', sortOrder: 4 },
      { labelEn: 'Resources', labelAm: 'መረጃዎች', href: '/resources/journal', sortOrder: 5 },
      { labelEn: 'Contact', labelAm: 'ያግኙን', href: '/contact', sortOrder: 6 },
    ];
    for (const item of headerItems) {
      await prisma.navigationItem.create({
        data: { location: NavLocation.HEADER, ...item, isVisible: true },
      });
    }
  }
}

async function seedFaqsAndPages(): Promise<void> {
  const categories = [
    {
      slug: 'samples-and-evaluation',
      nameEn: 'Samples & Evaluation',
      nameAm: 'ናሙና እና ግምገማ',
      sortOrder: 1,
    },
    {
      slug: 'export-logistics',
      nameEn: 'Export & Logistics',
      nameAm: 'ኤክስፖርት እና ጭነት',
      sortOrder: 2,
    },
  ];

  for (const cat of categories) {
    await prisma.faqCategory.upsert({
      where: { slug: cat.slug },
      update: cat,
      create: { ...cat, status: ContentStatus.PUBLISHED },
    });
  }

  const sampleCat = await prisma.faqCategory.findUnique({ where: { slug: 'samples-and-evaluation' } });
  if (sampleCat) {
    await prisma.faqEntry.upsert({
      where: { slug: 'how-to-request-green-coffee-sample' },
      update: {},
      create: {
        categoryId: sampleCat.id,
        slug: 'how-to-request-green-coffee-sample',
        questionEn: 'How can international roasters request a green coffee sample?',
        questionAm: 'ዓለም አቀፍ ቡና ቆዪዎች የአረንጓዴ ቡና ናሙና እንዴት መጠየቅ ይችላሉ?',
        answerEn: 'Use the Request a Sample form to share your target profiles, roasting objectives, and courier destination. Confirmed seasonal availability and dispatch steps are arranged directly.',
        answerAm: 'የናሙና መጠየቂያ ቅጹን በመጠቀም የሚፈልጉትን የቡና መገለጫ እና የመድረሻ አድራሻ ይላኩ።',
        sortOrder: 1,
        status: ContentStatus.PUBLISHED,
      },
    });
  }

  const pages = [
    { slug: 'home', template: 'homepage', status: ContentStatus.PUBLISHED },
    { slug: 'about-our-story', template: 'editorial', status: ContentStatus.PUBLISHED },
    { slug: 'privacy-policy', template: 'legal-draft', status: ContentStatus.DRAFT },
    { slug: 'terms-conditions', template: 'legal-draft', status: ContentStatus.DRAFT },
  ];

  for (const page of pages) {
    await prisma.page.upsert({
      where: { slug: page.slug },
      update: {},
      create: {
        ...page,
        publishedAt: page.status === ContentStatus.PUBLISHED ? new Date() : null,
      },
    });
  }
}

async function main(): Promise<void> {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL environment variable is required to run prisma/seed.ts.');
  }
  await seedRolesAndPermissions();
  await seedOriginsAndCategories();
  await seedReferenceProducts();
  await seedSiteSettingsAndNavigation();
  await seedFaqsAndPages();
  console.log('Seed completed cleanly (no admin password was seeded; use `npm run admin:create`).');
}

main()
  .catch((err) => {
    console.error('Seed failed:', err instanceof Error ? err.message : 'Unknown error');
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
