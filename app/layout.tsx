import type { Metadata, Viewport } from "next";
// Fonts are self-hosted from npm packages: fast, private, and they work offline.
// import "@fontsource-variable/baloo-2";
// import "@fontsource-variable/nunito";
// import "@fontsource-variable/caveat";
import "./globals.css";
import { BRAND } from "@/lib/site";

export const metadata: Metadata = {
  title: `${BRAND.name}: ${BRAND.tagline}`,
  description: BRAND.description,
  openGraph: {
    title: `${BRAND.name}: ${BRAND.tagline}`,
    description: BRAND.description,
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fff7e8",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}