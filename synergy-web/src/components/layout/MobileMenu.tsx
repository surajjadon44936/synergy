"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { site } from "@/config/site";

type Props = {
  open: boolean;
  onClose: () => void;
};

export function MobileMenu({ open, onClose }: Props) {
  const [about, setAbout] = useState(false);
  const [events, setEvents] = useState(false);
  const [upcoming, setUpcoming] = useState(false);
  const [past, setPast] = useState(false);
  const [eu, setEu] = useState(false);
  const [india, setIndia] = useState(false);
  const [uae, setUae] = useState(false);
  const [spain, setSpain] = useState(false);
  const [register, setRegister] = useState(false);

  useEffect(() => {
    if (!open) {
      setAbout(false);
      setEvents(false);
      setUpcoming(false);
      setPast(false);
      setEu(false);
      setIndia(false);
      setUae(false);
      setSpain(false);
      setRegister(false);
    }
  }, [open]);

  const link = useCallback(
    (href: string, label: string, className = "mm-link") => (
      <Link href={href} className={className} onClick={onClose}>
        {label}
      </Link>
    ),
    [onClose],
  );

  return (
    <div
      className={`mobile-menu${open ? " open" : ""}`}
      id="mobile-menu"
      aria-hidden={!open}
    >
      <div className={`mm-item${about ? " open" : ""}`}>
        <button type="button" className="mm-link" onClick={() => setAbout((v) => !v)}>
          About <span className="mm-arr" aria-hidden />
        </button>
        <div className="mm-sub">
          {link("/about", "About Us", "mm-sub-link")}
          {link("/team", "The Team", "mm-sub-link")}
        </div>
      </div>

      <div className={`mm-item${events ? " open" : ""}`}>
        <button type="button" className="mm-link" onClick={() => setEvents((v) => !v)}>
          Events <span className="mm-arr" aria-hidden />
        </button>
        <div className="mm-sub">
          <div className={`mm-sub-item${upcoming ? " open" : ""}`}>
            <button
              type="button"
              className="mm-sub-link"
              onClick={() => setUpcoming((v) => !v)}
            >
              Upcoming Events <span className="mm-arr" aria-hidden />
            </button>
            <div className="mm-sub2">
              <div className={`mm-sub2-item${eu ? " open" : ""}`}>
                <button
                  type="button"
                  className="mm-sub2-link"
                  onClick={() => setEu((v) => !v)}
                >
                  🇪🇺 Europe <span className="mm-arr" style={{ display: "inline-block", marginLeft: 6 }} aria-hidden />
                </button>
                <div className="mm-sub3">
                  {link("#", "Agenda", "mm-sub3-link")}
                  {link("#", "Sectors", "mm-sub3-link")}
                  {link("#", "Speakers", "mm-sub3-link")}
                  {link("#", "Exhibitors", "mm-sub3-link")}
                  {link("#", "Attendees", "mm-sub3-link")}
                  {link("#", "Startups", "mm-sub3-link")}
                  {link("#", "Partners", "mm-sub3-link")}
                  {link("#", "Sponsors", "mm-sub3-link")}
                  {link("#", "Register", "mm-sub3-link")}
                </div>
              </div>
              <div className={`mm-sub2-item${india ? " open" : ""}`}>
                <button
                  type="button"
                  className="mm-sub2-link"
                  onClick={() => setIndia((v) => !v)}
                >
                  🇮🇳 India <span className="mm-arr" style={{ display: "inline-block", marginLeft: 6 }} aria-hidden />
                </button>
                <div className="mm-sub3">
                  {link("#", "Agenda", "mm-sub3-link")}
                  {link("#", "Sectors", "mm-sub3-link")}
                  {link("#", "Speakers", "mm-sub3-link")}
                  {link("#", "Exhibitors", "mm-sub3-link")}
                  {link("#", "Attendees", "mm-sub3-link")}
                  {link("#", "Startups", "mm-sub3-link")}
                  {link("#", "Partners", "mm-sub3-link")}
                  {link("#", "Sponsors", "mm-sub3-link")}
                  {link("#", "Register", "mm-sub3-link")}
                </div>
              </div>
              <div className={`mm-sub2-item${uae ? " open" : ""}`}>
                <button
                  type="button"
                  className="mm-sub2-link"
                  onClick={() => setUae((v) => !v)}
                >
                  🇦🇪 UAE <span className="mm-arr" style={{ display: "inline-block", marginLeft: 6 }} aria-hidden />
                </button>
                <div className="mm-sub3">
                  {link("#", "Agenda", "mm-sub3-link")}
                  {link("#", "Sectors", "mm-sub3-link")}
                  {link("#", "Speakers", "mm-sub3-link")}
                  {link("#", "Exhibitors", "mm-sub3-link")}
                  {link("#", "Attendees", "mm-sub3-link")}
                  {link("#", "Startups", "mm-sub3-link")}
                  {link("#", "Partners", "mm-sub3-link")}
                  {link("#", "Sponsors", "mm-sub3-link")}
                  {link("#", "Register", "mm-sub3-link")}
                </div>
              </div>
            </div>
          </div>
          <div className={`mm-sub-item${past ? " open" : ""}`}>
            <button type="button" className="mm-sub-link" onClick={() => setPast((v) => !v)}>
              Past Events <span className="mm-arr" aria-hidden />
            </button>
            <div className="mm-sub2">
              <div className={`mm-sub2-item${spain ? " open" : ""}`}>
                <button
                  type="button"
                  className="mm-sub2-link"
                  onClick={() => setSpain((v) => !v)}
                >
                  🇪🇸 Spain <span className="mm-arr" style={{ display: "inline-block", marginLeft: 6 }} aria-hidden />
                </button>
                <div className="mm-sub3">
                  {link("#", "Agenda", "mm-sub3-link")}
                  {link("#", "Sectors", "mm-sub3-link")}
                  {link("#", "Speakers", "mm-sub3-link")}
                  {link("#", "Exhibitors", "mm-sub3-link")}
                  {link("#", "Attendees", "mm-sub3-link")}
                  {link("#", "Startups", "mm-sub3-link")}
                  {link("#", "Partners", "mm-sub3-link")}
                  {link("#", "Sponsors", "mm-sub3-link")}
                  {link("#", "Register", "mm-sub3-link")}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={`mm-item${register ? " open" : ""}`}>
        <button type="button" className="mm-link" onClick={() => setRegister((v) => !v)}>
          Register <span className="mm-arr" aria-hidden />
        </button>
        <div className="mm-sub">
          {link("#", "Community Members", "mm-sub-link")}
          {link("#", "Exhibitors", "mm-sub-link")}
          {link("#", "Attendees", "mm-sub-link")}
          {link("#", "Delegation", "mm-sub-link")}
          {link("#", "Institutional Partner", "mm-sub-link")}
          {link("#", "Associate Partner", "mm-sub-link")}
          {link("#", "Funds / Investor", "mm-sub-link")}
        </div>
      </div>

      <div className="mm-item">
        <Link href="/community" className="mm-link" onClick={onClose}>
          Community
        </Link>
      </div>
      <div className="mm-item">
        <Link href="/case-studies" className="mm-link" onClick={onClose}>
          Case Studies
        </Link>
      </div>
      <div className="mm-item">
        <Link href="/opportunities" className="mm-link" onClick={onClose}>
          Opportunities
        </Link>
      </div>
      <div className="mm-item">
        <Link href="/#contact" className="mm-link" onClick={onClose}>
          Contact Us
        </Link>
      </div>

      <Link href={`mailto:${site.email}`} className="mm-cta" onClick={onClose}>
        Apply Now &rarr;
      </Link>
    </div>
  );
}
