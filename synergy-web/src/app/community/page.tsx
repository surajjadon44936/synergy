import type { Metadata } from "next";
import { HtmlContent } from "@/components/content/HtmlContent";
import { site } from "@/config/site";

const title = "Community";
const description =
  "A curated, high-value global ecosystem for ambitious companies ready to scale beyond boundaries — structured opportunities, relationships, and growth pathways across SYNERGY NEXUS.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title: `${title} | ${site.name}`,
    description,
    url: `${site.url}/community`,
  },
  alternates: { canonical: `${site.url}/community` },
};

export default function CommunityPage() {
  return (
    <main id="main" className="page-community">
      <HtmlContent file="community-main.html" />
    </main>
  );
}
