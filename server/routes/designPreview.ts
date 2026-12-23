import { Router } from 'express';
import path from 'path';
import fs from 'fs';

// Preserved static Stitch design reference router mounted at /design-preview.
// Static CMS screens are intentionally NOT mounted as an authenticated admin app.

const PUBLIC_REFERENCE_MAP: Record<string, string> = {
  'HomepageDesktop.html': '01._homepage_desktop/code.html',
  'AboutUs.html': '02._about_us_desktop/code.html',
  'ProductCatalog.html': '03._our_coffee_catalog_desktop/code.html',
  'ProductDetail.html': '04._coffee_product_detail_desktop/code.html',
  'CoffeeOrigins.html': '05._coffee_origins_desktop/code.html',
  'OurFarm.html': '06._our_farm_desktop/code.html',
  'QualityProcessing.html': '07._quality_processing_desktop/code.html',
  'Services.html': '08._export_services_desktop/code.html',
  'Sustainability.html': '09._sustainability_desktop/code.html',
  'RequestSample.html': '10._request_a_sample_desktop/code.html',
  'BuyerCenter.html': '11._buyer_center_desktop/code.html',
  'BulkRFQ.html': '12._bulk_export_rfq_desktop/code.html',
  'Gallery.html': '13._gallery_desktop/code.html',
  'Journal.html': '14._journal_desktop/code.html',
  'JournalDetail.html': '15._journal_article_detail_desktop/code.html',
  'Contact.html': '16._contact_us_desktop/code.html',
  'FAQ.html': '17._faq_desktop/code.html',
  'PrivacyPolicy.html': '18._privacy_policy_desktop/code.html',
  'TermsConditions.html': '19._terms_conditions_desktop/code.html',
  'NotFound.html': '20._404_page_not_found_desktop/code.html',
  'SearchResults.html': '21._search_results_desktop/code.html',
  'SuccessStates.html': '22._success_empty_states_desktop/code.html',
  'HomepageMobile.html': '01._homepage_mobile/code.html',
  'AboutUsMobile.html': '02._about_us_mobile/code.html',
  'ProductCatalogMobile.html': '03._our_coffee_catalog_mobile/code.html',
  'ProductDetailMobile.html': '04._coffee_product_detail_mobile/code.html',
  'CoffeeOriginsMobile.html': '05._coffee_origins_mobile/code.html',
  'OurFarmMobile.html': '06._our_farm_mobile/code.html',
  'QualityProcessingMobile.html': '07._quality_processing_mobile/code.html',
  'ServicesMobile.html': '08._export_services_mobile/code.html',
  'SustainabilityMobile.html': '09._sustainability_mobile/code.html',
  'RequestSampleMobile.html': '10._request_a_sample_mobile/code.html',
  'BuyerCenterMobile.html': '11._buyer_center_mobile/code.html',
  'BulkRFQMobile.html': '12._bulk_export_rfq_mobile/code.html',
  'GalleryMobile.html': '13._gallery_mobile/code.html',
  'JournalMobile.html': '14._journal_mobile/code.html',
  'JournalDetailMobile.html': '15._journal_article_detail_mobile/code.html',
  'ContactMobile.html': '16._contact_us_mobile/code.html',
  'FAQMobile.html': '17._faq_mobile/code.html',
  'PrivacyPolicyMobile.html': '18._privacy_policy_mobile/code.html',
  'TermsConditionsMobile.html': '19._terms_conditions_mobile/code.html',
  'NotFoundMobile.html': '20._404_page_not_found_mobile/code.html',
  'SearchResultsMobile.html': '21._search_results_mobile/code.html',
  'SuccessStatesMobile.html': '22._success_empty_states_mobile/code.html',
};

const LOWER_MAP = new Map(
  Object.entries(PUBLIC_REFERENCE_MAP).map(([key, value]) => [key.toLowerCase(), value])
);

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function createDesignPreviewRouter(siteDir: string): Router {
  const router = Router();
  const resolvedSiteDir = path.resolve(siteDir);

  router.use((_req, res, next) => {
    res.setHeader('X-Design-Reference', 'static-stitch-export');
    next();
  });

  // Minimal developer index listing the preserved public Stitch reference designs
  router.get('/', (_req, res) => {
    const entries = Object.keys(PUBLIC_REFERENCE_MAP).sort();
    const listItems = entries
      .map((name) => {
        const safeName = escapeHtml(name);
        return `<li><a href="/design-preview/${encodeURIComponent(name)}">${safeName}</a></li>`;
      })
      .join('\n');

    res.type('html').send(`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Design Reference Preview — Moges Yimer Beyene Coffee Exporter</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; background: #F5F7FA; color: #14211C; margin: 0; padding: 32px 20px; line-height: 1.5; }
    main { max-width: 900px; margin: 0 auto; background: #FFFFFF; border: 1px solid #E2E8F0; padding: 32px; }
    h1 { margin: 0 0 8px; font-size: 24px; color: #102B21; }
    p { margin: 0 0 20px; color: #4A5952; font-size: 14px; }
    a.back { display: inline-block; margin-bottom: 20px; color: #16865D; font-weight: 600; text-decoration: none; }
    ul { columns: 2; gap: 24px; list-style: none; padding: 0; margin: 0; }
    li { padding: 6px 0; border-bottom: 1px solid #F1F5F9; font-size: 14px; }
    li a { color: #102B21; text-decoration: none; }
    li a:hover { color: #16865D; text-decoration: underline; }
    @media (max-width: 640px) { ul { columns: 1; } }
  </style>
</head>
<body>
  <main>
    <a class="back" href="/">← Back to Live Phase 1 Application</a>
    <h1>Preserved Stitch Public Design References</h1>
    <p>Static UI/UX reference exports kept separately for development review. Static CMS admin mockups are intentionally not exposed as an authenticated application.</p>
    <ul>${listItems}</ul>
  </main>
</body>
</html>`);
  });

  // Resolve public reference pages safely inside the Stitch directory
  router.get('/*splat', (req, res) => {
    let decodedPath: string;
    try {
      decodedPath = decodeURIComponent(req.path);
    } catch {
      res.status(400).send('Invalid path');
      return;
    }

    const baseName = path.posix.basename(decodedPath);
    const relPath = LOWER_MAP.get(baseName.toLowerCase());
    if (!relPath) {
      res.status(404).send('Design reference page not found');
      return;
    }

    const fullPath = path.resolve(resolvedSiteDir, relPath);
    if (!fullPath.startsWith(resolvedSiteDir + path.sep) || !fs.existsSync(fullPath)) {
      res.status(404).send('Design reference file missing');
      return;
    }

    res.sendFile(fullPath);
  });

  return router;
}
