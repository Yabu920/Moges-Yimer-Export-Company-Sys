import { desc } from "drizzle-orm";
import { chatGPTSignInPath, getChatGPTUser } from "../chatgpt-auth";
import { getDb } from "../../db";
import { inquiries } from "../../db/schema";
import { getCatalog, type Product } from "../../lib/catalog";
import { coffeeProcesses, defaultCoffee, lotAvailability, photoOptions } from "../../lib/coffee";
import { canManageCatalog } from "../../lib/coffee-server";

export const dynamic = "force-dynamic";

const kindLabels: Record<string, string> = {
  availability: "Availability and pricing",
  sample: "Sample request",
  general: "General inquiry",
};

const feedback: Record<string, string> = {
  done: "Catalog changes saved.",
  invalid: "Check the product link, titles, descriptions and photo.",
  duplicate: "A product already uses this link. Choose a different product link.",
  missing: "The requested product could not be found.",
  unavailable: "Catalog changes could not be saved. Try again later.",
};

function CatalogEditor({ product, creating }: { product?: Product; creating: boolean }) {
  return <form className="form-panel" method="post" action="/api/catalog">
    <h2>{creating ? "Add product" : "Edit product"}</h2>
    <input type="hidden" name="mode" value={creating ? "create" : "edit"}/>
    {!creating && <input type="hidden" name="slug" value={product?.slug}/>}
    <div className="form-grid">
      {creating && <label className="wide">Product link<input name="slug" required maxLength={80} pattern="[a-z0-9]+(-[a-z0-9]+)*" placeholder="ethiopian-coffee-name" aria-describedby="slug-hint"/><span id="slug-hint">Use lowercase letters, numbers and single hyphens.</span></label>}
      <label>English product name<input name="nameEn" required maxLength={100} defaultValue={product?.nameEn}/></label>
      <label>Amharic product name<input name="nameAm" required maxLength={100} defaultValue={product?.nameAm} lang="am"/></label>
      <label>English description<textarea name="descriptionEn" rows={4} required maxLength={700} defaultValue={product?.descriptionEn}/></label>
      <label>Amharic description<textarea name="descriptionAm" rows={4} required maxLength={700} defaultValue={product?.descriptionAm} lang="am"/></label>
      <label>Origin in English (optional)<input name="originEn" maxLength={100} defaultValue={product?.originEn}/></label>
      <label>Origin in Amharic (optional)<input name="originAm" maxLength={100} defaultValue={product?.originAm} lang="am"/></label>
      <label>Processing method (optional)<select name="processing" defaultValue={product?.processing ?? ""}>
        <option value="">Unspecified</option>
        {coffeeProcesses.map(item => <option key={item.key} value={item.key}>{item.en}</option>)}
      </select></label>
      <label>Grade (optional)<input name="grade" maxLength={40} defaultValue={product?.grade}/></label>
      <label>Harvest or crop season (optional)<input name="harvest" maxLength={40} defaultValue={product?.harvest}/></label>
      <label>Lot reference (optional)<input name="lotReference" maxLength={80} defaultValue={product?.lotReference}/></label>
      <label>Availability<select name="availability" defaultValue={product?.availability ?? ""}>
        <option value="">Unspecified · ask for confirmation</option>
        {lotAvailability.map(status => <option key={status.key} value={status.key}>{status.en}</option>)}
      </select></label>
      <label>Elevation (optional)<input name="altitude" maxLength={60} defaultValue={product?.altitude}/></label>
      <label>English tasting notes (optional)<input name="cupProfileEn" maxLength={300} defaultValue={product?.cupProfileEn}/></label>
      <label>Amharic tasting notes (optional)<input name="cupProfileAm" maxLength={300} defaultValue={product?.cupProfileAm} lang="am"/></label>
      <label>English specifications (optional)<textarea name="detailsEn" rows={4} maxLength={1200} defaultValue={product?.detailsEn}/></label>
      <label>Amharic specifications (optional)<textarea name="detailsAm" rows={4} maxLength={1200} defaultValue={product?.detailsAm} lang="am"/></label>
      <label>Catalog photo<select name="photo" defaultValue={product?.photo ?? "beans"}>{photoOptions.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}</select></label>
      <label>Visibility<select name="published" defaultValue={product?.published ? "true" : "false"}><option value="true">Published</option><option value="false">Draft</option></select></label>
    </div>
    <button type="submit" className="button button-dark">Save product</button>
  </form>;
}

export default async function Admin({ searchParams }: { searchParams: Promise<{ save?: string; edit?: string; new?: string; view?: string }> }) {
  const query = await searchParams;
  const user = await getChatGPTUser();
  if (!await canManageCatalog()) return <main className="shell section admin">
    <a href="/">Moges Yimer Beyene Coffee</a><h1>Site administration</h1>
    {user ? <p>This account does not have access.</p> : <a target="_top" href={chatGPTSignInPath("/admin")} className="button button-dark">Sign in</a>}
  </main>;

  let products: Product[];
  let messages: (typeof inquiries.$inferSelect)[];
  try {
    [products, messages] = await Promise.all([
      getCatalog(),
      getDb().select().from(inquiries).orderBy(desc(inquiries.createdAt)).limit(100),
    ]);
  } catch {
    return <main className="shell section admin"><a href="/">Visit website</a><h1>Site administration</h1><p role="alert">The database is temporarily unavailable. Try again later.</p></main>;
  }
  const creating = query.new === "1";
  const product = products.find(item => item.slug === (query.edit ?? defaultCoffee.slug));
  const status = query.save && Object.hasOwn(feedback, query.save) ? feedback[query.save] : "";

  const view = creating || query.edit || query.save ? "products" : query.view === "products" || query.view === "inquiries" ? query.view : "overview";
  const tabs = [{id:"overview", label:"Overview"}, {id:"products", label:"Coffee products"}, {id:"inquiries", label:"Buyer inquiries"}];
  return <div className="cms-workspace">
    <aside className="cms-sidebar">
      <a className="cms-brand" href="/admin">MOGES YIMER<small>CMS WORKSPACE</small></a>
      <nav aria-label="CMS navigation">{tabs.map(tab => <a key={tab.id} href={"/admin?view="+tab.id} aria-current={view===tab.id?"page":undefined}>{tab.label}</a>)}</nav>
      <a className="cms-website" href="/">View website ↗</a>
    </aside>
    <main className="admin cms-main" id="cms-main">
      <header className="cms-topbar"><span>Workspace / {tabs.find(tab=>tab.id===view)?.label}</span><a href="/">View website ↗</a></header>
      <div className="cms-body">
      <h1>{view==="overview"?"Business overview":view==="products"?"Coffee products":"Buyer inquiries"}</h1>
      {view==="overview" && <>
        <p className="cms-muted">Manage your catalog and buyer inquiries. Counts reflect the current catalog and latest 100 inquiries, not lifetime analytics.</p>
        <div className="cms-metrics">{[{label:"Catalog products",value:products.length},{label:"Published",value:products.filter(p=>p.published).length},{label:"Drafts",value:products.filter(p=>!p.published).length},{label:"Recent sample requests",value:messages.filter(m=>m.kind==="sample").length},{label:"Recent price inquiries",value:messages.filter(m=>m.kind==="availability").length},{label:"Recent general inquiries",value:messages.filter(m=>m.kind==="general").length}].map(item=><article key={item.label}><p>{item.label}</p><strong>{item.value}</strong></article>)}</div>
        <div className="cms-quick"><a className="button button-dark" href="/admin?new=1">Add product</a><a className="button button-light" href="/admin?view=inquiries">Review inquiries</a></div>
      </>}
      {view==="products" && 
    <section className="admin-catalog">
      <div className="admin-catalog-header"><h2>Coffee catalog</h2><a className="button button-light" href="/admin?new=1">Add product</a></div>
      <ul className="admin-products">{products.map(item => <li key={item.slug}>
        <a aria-current={!creating && item.slug === product?.slug ? "page" : undefined} href={`/admin?edit=${item.slug}`}>{item.nameEn}</a>
        <span>{item.published ? "Published" : "Draft"}</span>
        {item.published && <a href={`/products/${item.slug}`}>View page</a>}
      </li>)}</ul>
      {status && <p className="form-status" role={query.save === "done" ? "status" : "alert"}>{status}</p>}
      {creating || product ? <CatalogEditor key={creating ? "new" : product?.slug} product={creating ? undefined : product} creating={creating}/> : <p>Select a product to edit it.</p>}
    </section>}
    {(view==="inquiries" || view==="overview") && <section className="inbox">
      <h2>Buyer inquiries</h2>
      {messages.length === 0 ? <p>No inquiries yet.</p> : <ul>
        {messages.map(item => <li key={item.id}>
          <h3>{kindLabels[item.kind]} · {item.market === "domestic" ? "Domestic" : "International"}</h3>
          <p>{item.name} · <a href={`mailto:${encodeURIComponent(item.email)}`}>{item.email}</a></p>
          {item.productSlug && <p>Product: {products.find(product => product.slug === item.productSlug)?.nameEn ?? item.productSlug}</p>}
          {(item.company || item.destination || item.quantity) && <dl className="trade-specifications">
            {item.company && <div><dt>Company</dt><dd>{item.company}</dd></div>}
            {item.destination && <div><dt>Destination</dt><dd>{item.destination}</dd></div>}
            {item.quantity && <div><dt>Estimated quantity</dt><dd>{item.quantity}</dd></div>}
          </dl>}
          <p className="message">{item.message}</p>
          <time dateTime={new Date(item.createdAt).toISOString()}>{new Intl.DateTimeFormat("en-ET", { dateStyle: "medium", timeStyle: "short", timeZone: "Africa/Addis_Ababa" }).format(item.createdAt)}</time>
        </li>)}
      </ul>}
    </section>}
    </div></main></div>;
}
