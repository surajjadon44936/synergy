import type { Metadata } from "next";
import { HtmlContent } from "@/components/content/HtmlContent";
import { site } from "@/config/site";

const title = "Opportunities";
const description =
  "Explore deal-flow, partnerships, and growth pathways on the SYNERGY NEXUS global business platform — structured introductions and high-trust collaboration.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title: `${title} | ${site.name}`,
    description,
    url: `${site.url}/opportunities`,
  },
  alternates: { canonical: `${site.url}/opportunities` },
};

export default function OpportunitiesPage() {
  return (
    <main id="main" className="page-opportunities">
      <HtmlContent file="opportunities-main.html" />
    </main>
  );
}
