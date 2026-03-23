import Image from "next/image";
import Link from "next/link";
import { site } from "@/config/site";

/** Natural pixel size of synergy-nexus-logo.jpeg (used for aspect ratio). */
const LOGO_NATURAL = { width: 951, height: 565 } as const;

type LogoProps = {
  className?: string;
  /** Bar height target; width follows aspect ratio. */
  height?: number;
};

export function Logo({ className, height = 52 }: LogoProps) {
  return (
    <Link href="/" className={className ?? "nav-logo"} aria-label={site.name}>
      <Image
        src={site.logoSrc}
        alt=""
        width={LOGO_NATURAL.width}
        height={LOGO_NATURAL.height}
        sizes={`${Math.round((height * LOGO_NATURAL.width) / LOGO_NATURAL.height)}px`}
        style={{
          height: `${height}px`,
          width: "auto",
          maxWidth: "min(320px, 55vw)",
          objectFit: "contain",
          objectPosition: "left center",
        }}
        priority
      />
    </Link>
  );
}
