"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site, whatsappHref } from "@/lib/site";

function currentId(pathname: string) {
  if (pathname === "/") return "home";
  if (pathname.startsWith("/about")) return "about";
  if (
    pathname.startsWith("/services") ||
    pathname.startsWith("/brands") ||
    pathname.startsWith("/laptop-repair") ||
    pathname.startsWith("/desktop-repair") ||
    pathname.startsWith("/computer-repair")
  ) {
    return "services";
  }
  if (pathname.startsWith("/guides")) return "guides";
  if (
    pathname.startsWith("/contact") ||
    pathname.startsWith("/hoskote") ||
    pathname.startsWith("/hours") ||
    pathname.startsWith("/before-you-visit") ||
    pathname.startsWith("/faq") ||
    pathname.startsWith("/organisations")
  ) {
    return "contact";
  }
  return "";
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const navId = currentId(pathname);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="top">
      <Link className="brand" href="/">
        <span className="brand-plate">
          <Image src="/images/logo.png" width={120} height={48} alt={site.shortName} priority />
        </span>
        <span className="brand-name">{site.name}</span>
      </Link>
      <button
        className="nav-toggle"
        type="button"
        data-nav-toggle
        aria-expanded={open}
        aria-controls="site-nav"
        onClick={() => setOpen((value) => !value)}
      >
        Menu
      </button>
      <nav className={`nav${open ? " is-open" : ""}`} id="site-nav" data-nav aria-label="Site">
        {site.nav.map((item) => (
          <Link key={item.id} href={item.href} aria-current={navId === item.id ? "page" : undefined}>
            {item.label}
          </Link>
        ))}
      </nav>
      <a className="whatsapp-top" href={whatsappHref()} target="_blank" rel="noopener noreferrer">
        WhatsApp
      </a>
      <a className="call-top" href={site.phoneHref}>
        Call {site.phoneDisplay}
      </a>
    </header>
  );
}
