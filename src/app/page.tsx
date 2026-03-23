import type { Metadata } from "next";
import { HtmlContent } from "@/components/content/HtmlContent";
import { site } from "@/config/site";
import "@/styles/home-animations.css";

export const metadata: Metadata = {
  title: site.tagline,
  description: site.description,
  openGraph: {
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
    url: site.url,
  },
  alternates: { canonical: site.url },
};

export default function HomePage() {
  return (
    <main id="main" className="home-page">
      <HtmlContent file="home-main.html" />
    </main>
  );
}
