import type { Metadata } from "next";
import { HtmlContent } from "@/components/content/HtmlContent";
import { site } from "@/config/site";

const title = "About Us";
const description =
  "SYNERGY NEXUS is a high-impact global platform connecting technology companies with international corporates and decision-makers — powered by the IBEX Cluster for year-round, outcome-driven engagement.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title: `${title} | ${site.name}`,
    description,
    url: `${site.url}/about`,
  },
  alternates: { canonical: `${site.url}/about` },
};

export default function AboutPage() {
  return (
    <main id="main">
      <HtmlContent file="about-main.html" />
    </main>
  );
}
