import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import { ClientShellEffects } from "@/components/layout/ClientShellEffects";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { OrganizationJsonLd } from "@/components/seo/JsonLd";
import { site } from "@/config/site";
import "@/styles/globals.css";
import "@/styles/community-page.css";
import "@/styles/case-studies-page.css";
import "@/styles/opportunities-page.css";
import "@/styles/about-page.css";
import "@/styles/team-page.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-montserrat",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "SYNERGY NEXUS",
    "global business platform",
    "B2B summit",
    "cross-border investment",
    "Europe India UAE",
    "innovation ecosystem",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: site.name,
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={montserrat.variable}>
      <body className={montserrat.className}>
        <OrganizationJsonLd />
        <ClientShellEffects />
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
