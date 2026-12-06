import type { Metadata } from "next";
import "./globals.css";
import "./immersive.css";

export const metadata: Metadata = {
  title: "Moges Yimer Beyene | Ethiopian Coffee Exporter",
  description: "Explore Ethiopian green coffee and contact Moges Yimer Beyene about local supply, export inquiries and samples.",
  icons: { icon: "/mark.svg" },
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
