import { redirect } from "next/navigation";
import { CoffeeSite } from "../coffee-site";
import { contactPath } from "../../lib/coffee";

export const dynamic = "force-dynamic";

export default async function Page({ searchParams }: { searchParams: Promise<{ inquiry?: string }> }) {
  const { inquiry } = await searchParams;
  if (inquiry && ["sent", "invalid", "busy", "unavailable"].includes(inquiry)) {
    redirect(contactPath("am") + "?inquiry=" + inquiry + "#inquire");
  }
  return <CoffeeSite language="am" />;
}
