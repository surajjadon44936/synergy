"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Parity with the original HTML: sticky nav shadow + scroll-reveal on `.rv` blocks.
 */
export function ClientShellEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const navbar = document.getElementById("navbar");
    const onScroll = () => {
      if (!navbar) return;
      navbar.classList.toggle("scrolled", window.scrollY > 10);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const rv = document.querySelectorAll<HTMLElement>(".rv");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("vs");
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.07 },
    );
    rv.forEach((el) => obs.observe(el));

    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            revealObs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1 },
    );
    document.querySelectorAll(".reveal").forEach((el) => revealObs.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      obs.disconnect();
      revealObs.disconnect();
    };
  }, [pathname]);

  return null;
}
