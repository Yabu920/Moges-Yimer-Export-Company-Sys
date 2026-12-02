import { env } from "cloudflare:workers";
import { getChatGPTUser } from "../app/chatgpt-auth";

export async function canManageCatalog() {
  const adminEmail = (env as typeof env & { ADMIN_EMAIL?: string }).ADMIN_EMAIL?.trim().toLowerCase();
  if (!adminEmail) return false;
  const user = await getChatGPTUser();
  return user?.email.toLowerCase() === adminEmail;
}

export async function readForm(request: Request) {
  const type = request.headers.get("content-type")?.split(";")[0];
  const trustedOrigin = "https://moges-yimer-coffee.gleamingloom8.chatgpt.site";
  const origin = request.headers.get("origin");
  const fetchSite = request.headers.get("sec-fetch-site");
  if (
    type !== "application/x-www-form-urlencoded" ||
    (fetchSite && fetchSite !== "same-origin") ||
    (origin !== new URL(request.url).origin && origin !== trustedOrigin)
  ) return null;

  const reader = request.body?.getReader();
  if (!reader) return null;
  const decoder = new TextDecoder();
  let bytes = 0;
  let body = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > 48_000) {
        await reader.cancel();
        return null;
      }
      body += decoder.decode(value, { stream: true });
    }
    return new URLSearchParams(body + decoder.decode());
  } catch {
    return null;
  }
}

export function backTo(path: string) {
  return new Response(null, { status: 303, headers: { Location: path, "Cache-Control": "no-store" } });
}
