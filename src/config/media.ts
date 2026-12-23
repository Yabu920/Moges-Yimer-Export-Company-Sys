// Client-only image asset manifest bundled cleanly by Vite.
// Never import these assets inside server/ or server.ts.

import heroEthiopianHighlands from '../assets/images/hero_ethiopian_highlands_1797696524136.jpg';
import originRedCherries from '../assets/images/origin_red_cherries_1797696523866.jpg';
import lotWashedGreenBeans from '../assets/images/lot_washed_green_beans_1797696524520.jpg';
import dryingRaisedBeds from '../assets/images/drying_raised_beds_1797696524059.jpg';
import cuppingQualityLab from '../assets/images/cupping_quality_lab_1797696526723.jpg';
import exportJuteWarehouse from '../assets/images/export_jute_warehouse_1797696527365.jpg';

export const MEDIA = {
  heroHighlands: heroEthiopianHighlands,
  redCherries: originRedCherries,
  washedGreenBeans: lotWashedGreenBeans,
  raisedBeds: dryingRaisedBeds,
  cuppingLab: cuppingQualityLab,
  juteWarehouse: exportJuteWarehouse,
} as const;
