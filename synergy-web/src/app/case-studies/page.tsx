import type { Metadata } from "next";
import { HtmlContent } from "@/components/content/HtmlContent";
import { site } from "@/config/site";

const title = "Case Studies";
const description =
  "Evidence-led outcomes from SYNERGY NEXUS programmes — cross-border partnerships, commercial traction, and ecosystem impact across regions and sectors.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title: `${title} | ${site.name}`,
    description,
    url: `${site.url}/case-studies`,
  },
  alternates: { canonical: `${site.url}/case-studies` },
};

export default function CaseStudiesPage() {
  return (
    <main id="main" className="page-case-studies">
      <HtmlContent file="case-studies-main.html" />
    </main>
  );
}
