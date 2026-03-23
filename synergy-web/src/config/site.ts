export const site = {
  name: "SYNERGY NEXUS",
  tagline: "Global Business Platform",
  description:
    "SYNERGY NEXUS is a curated global platform connecting founders, CXOs, investors, and policymakers for partnerships, cross-border investments, and strategic alliances across Europe, India, UAE and beyond.",
  email: "info@synergynexus.com",
  /** Set in production: NEXT_PUBLIC_SITE_URL=https://www.synergynexus.com */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.synergynexus.com",
  /** Full wordmark (includes company name) — `public/assets/synergy-nexus-logo.jpeg` */
  logoSrc: "/assets/synergy-nexus-logo.jpeg",
} as const;
