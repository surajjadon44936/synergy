"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { site } from "@/config/site";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

function NavArrow() {
  return <span className="arr" aria-hidden />;
}

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    document.body.style.overflow = "";
  }, []);

  const toggleMenu = useCallback(() => {
    setMenuOpen((o) => {
      const next = !o;
      document.body.style.overflow = next ? "hidden" : "";
      return next;
    });
  }, []);

  useEffect(() => {
    closeMenu();
  }, [pathname, closeMenu]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      const t = e.target as Node;
      if (
        menuRef.current?.contains(t) ||
        hamburgerRef.current?.contains(t)
      ) {
        return;
      }
      closeMenu();
    };
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, [closeMenu]);

  const navLinkClass = (path: string) =>
    pathname === path ? "nl active" : "nl";

  const aboutSectionActive =
    pathname === "/about" || pathname === "/team";

  return (
    <>
      <div className="topbar">
        <div className="tb-l">
          <a href={`mailto:${site.email}`}>
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden>
              <rect x="1" y="2.5" width="11" height="8" rx="1.5" stroke="rgba(255,255,255,.5)" strokeWidth="1.2" />
              <path d="M1 4l5.5 3.5L12 4" stroke="rgba(255,255,255,.5)" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
            {site.email}
          </a>
          <span style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 11.5, fontWeight: 500, color: "rgba(255,255,255,.52)", letterSpacing: "0.04em" }}>
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden>
              <circle cx="6.5" cy="5.5" r="2.5" stroke="rgba(255,255,255,.5)" strokeWidth="1.2" />
              <path d="M6.5 11s4.5-3.5 4.5-5.5a4.5 4.5 0 00-9 0c0 2 4.5 5.5 4.5 5.5z" stroke="rgba(255,255,255,.5)" strokeWidth="1.2" />
            </svg>
            Dubai, UAE · Mumbai, India · Europe
          </span>
        </div>
        <div className="tb-soc">
          <a href="#" title="LinkedIn" aria-label="LinkedIn">
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden>
              <rect x="1" y="1" width="11" height="11" rx="2" stroke="rgba(255,255,255,.55)" strokeWidth="1.2" />
              <path d="M4 5.5v4M4 3.5v.5M6 9.5v-2c0-1 .5-2 2-2s2 1 2 2v2M6 5.5v4" stroke="rgba(255,255,255,.55)" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </a>
          <a href="#" title="X / Twitter" aria-label="X">
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden>
              <path d="M2 2l9 9M11 2l-9 9" stroke="rgba(255,255,255,.55)" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </a>
          <a href="#" title="Instagram" aria-label="Instagram">
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden>
              <rect x="1.5" y="1.5" width="10" height="10" rx="3" stroke="rgba(255,255,255,.55)" strokeWidth="1.2" />
              <circle cx="6.5" cy="6.5" r="2.5" stroke="rgba(255,255,255,.55)" strokeWidth="1.2" />
              <circle cx="10" cy="3" r=".7" fill="rgba(255,255,255,.55)" />
            </svg>
          </a>
          <a href="#" title="Facebook" aria-label="Facebook">
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden>
              <rect x="1.5" y="1.5" width="10" height="10" rx="2.5" stroke="rgba(255,255,255,.55)" strokeWidth="1.2" />
              <path d="M7.5 11.5V7H9l.5-2H7.5V3.5c0-.5.3-1 1-1H10" stroke="rgba(255,255,255,.55)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>

      <nav className="navbar" id="navbar">
        <div className="nav-wrap">
          <Logo />
          <ul className="nav-menu">
            <li className="ni">
              <span className={aboutSectionActive ? "nl active" : "nl"}>
                About <NavArrow />
              </span>
              <ul className="dd1">
                <li className="di">
                  <Link className="dl" href="/about">
                    About Us
                  </Link>
                </li>
                <li className="di">
                  <Link className="dl" href="/team">
                    The Team
                  </Link>
                </li>
              </ul>
            </li>
            <li className="ni">
              <span className="nl">
                Events <NavArrow />
              </span>
              <ul className="dd1">
                <li className="di">
                  <span className="dl">
                    Upcoming Events <span className="rarr" aria-hidden />
                  </span>
                  <ul className="dd2">
                    <li className="di">
                      <span className="dl">
                        🇪🇺 Europe <span className="rarr" aria-hidden />
                      </span>
                      <ul className="dd3">
                        <li className="di">
                          <Link className="dl" href="#">
                            Agenda
                          </Link>
                        </li>
                        <li className="di">
                          <Link className="dl" href="#">
                            Sectors
                          </Link>
                        </li>
                        <li className="di">
                          <Link className="dl" href="#">
                            Speakers
                          </Link>
                        </li>
                        <li className="di">
                          <Link className="dl" href="#">
                            Exhibitors
                          </Link>
                        </li>
                        <li className="di">
                          <Link className="dl" href="#">
                            Attendees
                          </Link>
                        </li>
                        <li className="di">
                          <Link className="dl" href="#">
                            Startups
                          </Link>
                        </li>
                        <li className="di">
                          <Link className="dl" href="#">
                            Partners
                          </Link>
                        </li>
                        <li className="di">
                          <Link className="dl" href="#">
                            Sponsors
                          </Link>
                        </li>
                        <li className="di">
                          <Link className="dl" href="#">
                            Register
                          </Link>
                        </li>
                      </ul>
                    </li>
                    <li className="di">
                      <span className="dl">
                        🇮🇳 India <span className="rarr" aria-hidden />
                      </span>
                      <ul className="dd3">
                        <li className="di">
                          <Link className="dl" href="#">
                            Agenda
                          </Link>
                        </li>
                        <li className="di">
                          <Link className="dl" href="#">
                            Sectors
                          </Link>
                        </li>
                        <li className="di">
                          <Link className="dl" href="#">
                            Speakers
                          </Link>
                        </li>
                        <li className="di">
                          <Link className="dl" href="#">
                            Exhibitors
                          </Link>
                        </li>
                        <li className="di">
                          <Link className="dl" href="#">
                            Attendees
                          </Link>
                        </li>
                        <li className="di">
                          <Link className="dl" href="#">
                            Startups
                          </Link>
                        </li>
                        <li className="di">
                          <Link className="dl" href="#">
                            Partners
                          </Link>
                        </li>
                        <li className="di">
                          <Link className="dl" href="#">
                            Sponsors
                          </Link>
                        </li>
                        <li className="di">
                          <Link className="dl" href="#">
                            Register
                          </Link>
                        </li>
                      </ul>
                    </li>
                    <li className="di">
                      <span className="dl">
                        🇦🇪 UAE <span className="rarr" aria-hidden />
                      </span>
                      <ul className="dd3">
                        <li className="di">
                          <Link className="dl" href="#">
                            Agenda
                          </Link>
                        </li>
                        <li className="di">
                          <Link className="dl" href="#">
                            Sectors
                          </Link>
                        </li>
                        <li className="di">
                          <Link className="dl" href="#">
                            Speakers
                          </Link>
                        </li>
                        <li className="di">
                          <Link className="dl" href="#">
                            Exhibitors
                          </Link>
                        </li>
                        <li className="di">
                          <Link className="dl" href="#">
                            Attendees
                          </Link>
                        </li>
                        <li className="di">
                          <Link className="dl" href="#">
                            Startups
                          </Link>
                        </li>
                        <li className="di">
                          <Link className="dl" href="#">
                            Partners
                          </Link>
                        </li>
                        <li className="di">
                          <Link className="dl" href="#">
                            Sponsors
                          </Link>
                        </li>
                        <li className="di">
                          <Link className="dl" href="#">
                            Register
                          </Link>
                        </li>
                      </ul>
                    </li>
                  </ul>
                </li>
                <li className="di">
                  <span className="dl">
                    Past Events <span className="rarr" aria-hidden />
                  </span>
                  <ul className="dd2">
                    <li className="di">
                      <span className="dl">
                        🇪🇸 Spain <span className="rarr" aria-hidden />
                      </span>
                      <ul className="dd3">
                        <li className="di">
                          <Link className="dl" href="#">
                            Agenda
                          </Link>
                        </li>
                        <li className="di">
                          <Link className="dl" href="#">
                            Sectors
                          </Link>
                        </li>
                        <li className="di">
                          <Link className="dl" href="#">
                            Speakers
                          </Link>
                        </li>
                        <li className="di">
                          <Link className="dl" href="#">
                            Exhibitors
                          </Link>
                        </li>
                        <li className="di">
                          <Link className="dl" href="#">
                            Attendees
                          </Link>
                        </li>
                        <li className="di">
                          <Link className="dl" href="#">
                            Startups
                          </Link>
                        </li>
                        <li className="di">
                          <Link className="dl" href="#">
                            Partners
                          </Link>
                        </li>
                        <li className="di">
                          <Link className="dl" href="#">
                            Sponsors
                          </Link>
                        </li>
                        <li className="di">
                          <Link className="dl" href="#">
                            Register
                          </Link>
                        </li>
                      </ul>
                    </li>
                  </ul>
                </li>
              </ul>
            </li>
            <li className="ni">
              <span className="nl">
                Register <NavArrow />
              </span>
              <ul className="dd1">
                <li className="di">
                  <Link className="dl" href="#">
                    Community Members
                  </Link>
                </li>
                <li className="di">
                  <Link className="dl" href="#">
                    Exhibitors
                  </Link>
                </li>
                <li className="di">
                  <Link className="dl" href="#">
                    Attendees
                  </Link>
                </li>
                <li className="di">
                  <Link className="dl" href="#">
                    Delegation
                  </Link>
                </li>
                <li className="di">
                  <Link className="dl" href="#">
                    Institutional Partner
                  </Link>
                </li>
                <li className="di">
                  <Link className="dl" href="#">
                    Associate Partner
                  </Link>
                </li>
                <li className="di">
                  <Link className="dl" href="#">
                    Funds / Investor
                  </Link>
                </li>
              </ul>
            </li>
            <li className="ni">
              <Link className={navLinkClass("/community")} href="/community">
                Community
              </Link>
            </li>
            <li className="ni">
              <Link className={navLinkClass("/case-studies")} href="/case-studies">
                Case Studies
              </Link>
            </li>
            <li className="ni">
              <Link className={navLinkClass("/opportunities")} href="/opportunities">
                Opportunities
              </Link>
            </li>
            <li className="ni">
              <Link className="nl" href="/#contact">
                Contact Us
              </Link>
            </li>
          </ul>
          <Link href={`mailto:${site.email}`} className="nav-cta">
            Apply Now
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
              <path d="M2.5 7h9M7 2.5l4.5 4.5L7 11.5" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
          <button
            ref={hamburgerRef}
            type="button"
            className={`hamburger${menuOpen ? " open" : ""}`}
            id="hamburger"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={toggleMenu}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      <div ref={menuRef}>
        <MobileMenu open={menuOpen} onClose={closeMenu} />
      </div>
    </>
  );
}
