import type { Metadata } from "next";
import { HtmlContent } from "@/components/content/HtmlContent";
import { site } from "@/config/site";

const title = "The Team";
const description =
  "Meet the leaders and builders behind SYNERGY NEXUS — entrepreneurship, investment, internationalization, and technology expertise driving purposeful global business connections.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title: `${title} | ${site.name}`,
    description,
    url: `${site.url}/team`,
  },
  alternates: { canonical: `${site.url}/team` },
};

export default function TeamPage() {
  return (
    <main id="main">
      <HtmlContent file="team-main.html" />
    </main>
  );
}
