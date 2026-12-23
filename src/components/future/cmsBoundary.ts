// Architecture boundary reserved for future authenticated CMS modules.
// Static Stitch CMS mockups are intentionally not exposed in Phase 1.

export interface CmsModuleBoundary {
  id: 'pages' | 'products' | 'origins' | 'articles' | 'inquiries' | 'media';
  phaseTarget: string;
  requiresAuth: true;
}

export const PLANNED_CMS_MODULES: CmsModuleBoundary[] = [
  { id: 'pages', phaseTarget: 'Phase 3', requiresAuth: true },
  { id: 'products', phaseTarget: 'Phase 3', requiresAuth: true },
  { id: 'origins', phaseTarget: 'Phase 3', requiresAuth: true },
  { id: 'articles', phaseTarget: 'Phase 3', requiresAuth: true },
  { id: 'inquiries', phaseTarget: 'Phase 3', requiresAuth: true },
  { id: 'media', phaseTarget: 'Phase 3', requiresAuth: true },
];
