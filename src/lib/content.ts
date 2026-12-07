export const locales = ["en","am"] as const;
export type Locale = typeof locales[number];
export function isLocale(value:string): value is Locale {return value==="en" || value==="am";}
export type Copy = {en:string;am:string};
export const copy = (en:string,am:string):Copy => ({en,am});
export const text = (locale:Locale,value:Copy)=>value[locale];
export const path = (locale:Locale,slug="")=>"/"+locale+(slug?"/"+slug:"");
export const nav = [
  {slug:"",label:copy("Home","መነሻ")},
  {slug:"about",label:copy("Our story","ስለ እኛ")},
  {slug:"coffee",label:copy("Our coffee","ቡናችን")},
  {slug:"origins",label:copy("Origins","መገኛዎች")},
  {slug:"quality",label:copy("Quality","ጥራት")},
  {slug:"services",label:copy("Services","አገልግሎቶች")},
  {slug:"buyer-center",label:copy("Buyer center","የገዢ ማዕከል")},
  {slug:"contact",label:copy("Contact","ያግኙን")},
] as const;
export type ContentPage={slug:string;title:Copy;intro:Copy;sections:{title:Copy;body:Copy}[]};
export const pages:ContentPage[]=[
 {slug:"about",title:copy("Rooted in Ethiopian coffee","የኢትዮጵያ ቡና መሠረት"),intro:copy("Moges Yimer Coffee Exporter connects buyers with Ethiopian coffee.","ሞገስ ይመር ቡና ላኪ ገዢዎችን ከኢትዮጵያ ቡና ጋር ያገናኛል።"),sections:[{title:copy("Our approach","አቀራረባችን"),body:copy("We focus on clear coffee information and direct conversations about buyer requirements.","ግልጽ የቡና መረጃ እና ከገዢዎች ጋር በፍላጎታቸው ላይ መነጋገር ላይ እናተኩራለን።")}]},
 {slug:"coffee",title:copy("Ethiopian green coffee","ያልተቆላ የኢትዮጵያ ቡና"),intro:copy("Explore green Arabica coffee. Verified lot details and availability will be published when confirmed.","ያልተቆላ አረቢካ ቡና ይመልከቱ። የተረጋገጡ የሎት መረጃዎች ሲዘጋጁ ይታተማሉ።"),sections:[]},
 {slug:"origins",title:copy("Ethiopian coffee origins","የኢትዮጵያ ቡና መገኛዎች"),intro:copy("Origin, elevation and growing conditions help buyers understand a coffee's character.","መገኛ፣ ከፍታ እና የእድገት ሁኔታ የቡና ባህሪን ለመረዳት ይረዳሉ።"),sections:[{title:copy("Discover the origin","መገኛውን ይወቁ"),body:copy("Ask for the verified origin and farm or supplier details of each offered lot.","ለእያንዳንዱ የቡና ሎት የተረጋገጠ መገኛና የአቅራቢ መረጃ ይጠይቁ።")}]},
 {slug:"quality",title:copy("Quality & processing","ጥራትና ዝግጅት"),intro:copy("Evaluate coffee using lot-specific information rather than generic claims.","ቡናን በተረጋገጠ የሎት መረጃ ይገምግሙ።"),sections:[{title:copy("Washed and natural","በውሃ የታጠበና በፍሬው የደረቀ"),body:copy("Washed coffee has its fruit removed before drying; natural coffee dries within the cherry. Confirm which process applies to the lot.","በውሃ የታጠበ ቡና ፍሬው ተለይቶ ይደርቃል፤ ናቹራል ቡና በፍሬው ውስጥ ይደርቃል።")}]},
 {slug:"services",title:copy("Coffee export services","የቡና ኤክስፖርት አገልግሎቶች"),intro:copy("Discuss sourcing, packaging, samples and export requirements for your order.","ስለ አቅርቦት፣ ማሸጊያ፣ ናሙናና ኤክስፖርት ፍላጎቶች ይወያዩ።"),sections:[{title:copy("Plan your order","ትዕዛዝዎን ያቅዱ"),body:copy("Prepare your requested coffee, volume, destination and documentation requirements. Commercial terms are confirmed individually.","የሚፈልጉትን ቡና፣ መጠን፣ መዳረሻና ሰነዶች ያዘጋጁ። የንግድ ውሎች በተናጠል ይረጋገጣሉ።")}]},
 {slug:"buyer-center",title:copy("Start your coffee partnership","የቡና ንግድ ትብብርዎን ይጀምሩ"),intro:copy("Two pathways for buyers: evaluate a coffee sample or discuss a bulk export quotation.","ለገዢዎች ሁለት አማራጮች፦ ናሙና ወይም የጅምላ ዋጋ ጥያቄ።"),sections:[]},
 {slug:"sample",title:copy("Request a sample","ናሙና ይጠይቁ"),intro:copy("Sample requests will open once the inquiry system is connected. No request is submitted on this preview.","የጥያቄ ስርዓቱ ሲገናኝ ናሙና መጠየቅ ይቻላል። በዚህ ማሳያ ምንም ጥያቄ አይላክም።"),sections:[]},
 {slug:"rfq",title:copy("Bulk export quotation","የጅምላ ኤክስፖርት ዋጋ ጥያቄ"),intro:copy("The quotation submission workflow is not connected yet. No quotation or request is generated here.","የዋጋ ጥያቄ ስርዓቱ ገና አልተገናኘም።"),sections:[]},
 {slug:"contact",title:copy("Contact our team","ቡድናችንን ያግኙ"),intro:copy("Official contact details and the inquiry form will be published after business verification and integration.","ኦፊሴላዊ አድራሻና የጥያቄ ቅጽ ከተረጋገጡና ከተዋሃዱ በኋላ ይታተማሉ።"),sections:[]},
];
