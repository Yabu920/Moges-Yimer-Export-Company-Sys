import { env } from "cloudflare:workers";
import { getPublishedProduct } from "../../../lib/catalog";
import { contactPath, isInquiryKind, isMarket, isProductSlug } from "../../../lib/coffee";
import { backTo, readForm } from "../../../lib/coffee-server";

export async function POST(request: Request) {
  const form = await readForm(request);
  if (!form) return new Response("Invalid form", { status: 400 });
  const language = form.get("language") === "am" ? "am" : "en";
  const marketValue = form.get("market") || "";
  const kindValue = form.get("kind") || "";
  const product = form.get("product") || "";
  const market = isMarket(marketValue) ? marketValue : undefined;
  const kind = isInquiryKind(kindValue) ? kindValue : undefined;
  const result = (status: string) => {
    const path = contactPath(language, { market, kind, product: isProductSlug(product) ? product : undefined });
    return backTo(path + (path.includes("?") ? "&" : "?") + "inquiry=" + status + "#inquire");
  };
  const name = form.get("name")?.trim() || "";
  const email = form.get("email")?.trim().toLowerCase() || "";
  const message = form.get("message")?.trim() || "";
  const company = form.get("company")?.trim() || "";
  const destination = form.get("destination")?.trim() || "";
  const quantity = form.get("quantity")?.trim() || "";
  if (form.get("website")) return result("invalid");
  if (
    !market || !kind || (product && !isProductSlug(product)) ||
    !name || name.length > 100 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 ||
    !message || message.length > 2000 ||
    company.length > 120 || destination.length > 120 || quantity.length > 60
  ) return result("invalid");

  const now = Date.now();
  try {
    if (product && !await getPublishedProduct(product)) return result("invalid");
    const write = await env.DB?.prepare(`
      INSERT INTO inquiries (id, market, kind, name, email, message, created_at, product_slug, company, destination, quantity)
      SELECT ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?
      WHERE NOT EXISTS (
        SELECT 1 FROM inquiries WHERE email = ? AND created_at > ?
      )
    `).bind(crypto.randomUUID(), market, kind, name, email, message, now, product || null, company || null, destination || null, quantity || null, email, now - 30_000).run();
    if (!write) return result("unavailable");
    return result(write.meta.changes ? "sent" : "busy");
  } catch {
    return result("unavailable");
  }
}
