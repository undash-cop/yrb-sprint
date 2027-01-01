"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function SiteEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("no-js");
    root.classList.add("js");

    let reduce = false;
    try {
      reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch {
      reduce = false;
    }
    root.classList.toggle("reduce-motion", reduce);

    function scroller(): Window | HTMLElement {
      return document.body.scrollHeight > document.body.clientHeight + 2 ? document.body : window;
    }

    function scrollTop() {
      const current = scroller();
      return current === window ? window.scrollY : (current as HTMLElement).scrollTop;
    }

    function onScroll() {
      root.classList.toggle("is-scrolled", scrollTop() > 8);
    }

    onScroll();
    const scrollTarget = scroller() === window ? window : document.body;
    scrollTarget.addEventListener("scroll", onScroll, { passive: true });

    const cinemaTimer = window.setTimeout(() => {
      root.classList.add("cinema-open");
    }, reduce ? 0 : 700);

    return () => {
      window.clearTimeout(cinemaTimer);
      scrollTarget.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    let reduce = false;
    try {
      reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch {
      reduce = false;
    }

    function scroller(): Window | HTMLElement {
      return document.body.scrollHeight > document.body.clientHeight + 2 ? document.body : window;
    }

    const reveals = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    function showAll() {
      reveals.forEach((node) => node.classList.add("is-in"));
    }

    let observer: IntersectionObserver | null = null;
    if (reduce || !("IntersectionObserver" in window)) {
      showAll();
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-in");
            observer?.unobserve(entry.target);
          });
        },
        {
          threshold: 0.08,
          root: scroller() === window ? null : document.body,
          rootMargin: "0px 0px -4% 0px"
        }
      );
      reveals.forEach((node) => {
        const rect = node.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
          node.classList.add("is-in");
        } else {
          observer?.observe(node);
        }
      });
    }
    const revealTimer = window.setTimeout(showAll, 1800);

    return () => {
      window.clearTimeout(revealTimer);
      observer?.disconnect();
    };
  }, [pathname]);

  return null;
}
