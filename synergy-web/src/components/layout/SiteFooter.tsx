import Image from "next/image";
import Link from "next/link";
import { site } from "@/config/site";

function Chevron() {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden>
      <path d="M2 5h6M5 2l3 3-3 3" stroke="rgba(255,255,255,.3)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SiteFooter() {
  return (
    <footer>
      <div className="foot-main">
        <div className="fb">
          <div className="fb-logo">
            <Image
              src={site.logoSrc}
              alt=""
              width={951}
              height={565}
              sizes="200px"
              style={{
                height: "52px",
                width: "auto",
                maxWidth: "260px",
                objectFit: "contain",
                objectPosition: "left center",
              }}
            />
          </div>
          <p>
            Architecting the Framework for Global Scaling and Cross-Border Innovation. A
            high-trust global business platform where leaders meet to collaborate, invest, and
            scale without borders.
          </p>
          <div className="fb-social">
            <a href="#" title="LinkedIn" aria-label="LinkedIn">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                <rect x="1" y="1" width="12" height="12" rx="2" stroke="rgba(255,255,255,.5)" strokeWidth="1.2" />
                <path d="M4.5 6v4M4.5 4v.4M6.5 10V7.5C6.5 6.5 7 6 8 6s1.5.5 1.5 1.5V10M6.5 6v4" stroke="rgba(255,255,255,.5)" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
            </a>
            <a href="#" title="X" aria-label="X">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                <path d="M2 2l10 10M12 2L2 12" stroke="rgba(255,255,255,.5)" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </a>
            <a href="#" title="Instagram" aria-label="Instagram">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                <rect x="2" y="2" width="10" height="10" rx="3" stroke="rgba(255,255,255,.5)" strokeWidth="1.2" />
                <circle cx="7" cy="7" r="2.5" stroke="rgba(255,255,255,.5)" strokeWidth="1.2" />
                <circle cx="10.5" cy="3.5" r=".8" fill="rgba(255,255,255,.5)" />
              </svg>
            </a>
            <a href="#" title="Facebook" aria-label="Facebook">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                <rect x="2" y="2" width="10" height="10" rx="2.5" stroke="rgba(255,255,255,.5)" strokeWidth="1.2" />
                <path d="M8.5 12V8H10l.5-2H8.5V4.5c0-.5.3-1 1-1H11" stroke="rgba(255,255,255,.5)" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>
        <div>
          <h5 className="fc-title">Events</h5>
          <ul className="fc-links">
            <li>
              <Link href="#">
                <Chevron /> Europe Summit
              </Link>
            </li>
            <li>
              <Link href="#">
                <Chevron /> India Summit
              </Link>
            </li>
            <li>
              <Link href="#">
                <Chevron /> UAE Summit
              </Link>
            </li>
            <li>
              <Link href="#">
                <Chevron /> Spain (Past)
              </Link>
            </li>
            <li>
              <Link href="#">
                <Chevron /> All Events
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h5 className="fc-title">Platform</h5>
          <ul className="fc-links">
            <li>
              <Link href="/about">
                <Chevron /> About Us
              </Link>
            </li>
            <li>
              <Link href="/team">
                <Chevron /> The Team
              </Link>
            </li>
            <li>
              <Link href="/community">
                <Chevron /> Community
              </Link>
            </li>
            <li>
              <Link href="/case-studies">
                <Chevron /> Case Studies
              </Link>
            </li>
            <li>
              <Link href="/opportunities">
                <Chevron /> Opportunities
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h5 className="fc-title">Register</h5>
          <ul className="fc-links">
            <li>
              <Link href="#">
                <Chevron /> Community Members
              </Link>
            </li>
            <li>
              <Link href="#">
                <Chevron /> Exhibitors
              </Link>
            </li>
            <li>
              <Link href="#">
                <Chevron /> Attendees
              </Link>
            </li>
            <li>
              <Link href="#">
                <Chevron /> Institutional Partner
              </Link>
            </li>
            <li>
              <Link href="#">
                <Chevron /> Funds / Investor
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="foot-bottom">
        <p>© 2024 SYNERGY NEXUS. All rights reserved.</p>
        <div className="fbl">
          <Link href="#">Privacy Policy</Link>
          <Link href="#">Terms of Use</Link>
          <Link href="#">Cookie Policy</Link>
        </div>
      </div>
    </footer>
  );
}
