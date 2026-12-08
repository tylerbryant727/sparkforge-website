"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  ["About", "/about"],
  ["Services", "/services"],
  ["Projects", "/projects"],
  ["Technologies", "/technologies"],
  ["Contact", "/contact"],
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container site-header-inner">
        <Link
          href="/"
          className="brand"
          aria-label="Sparkforge Technologies home"
          onClick={() => setOpen(false)}
        >
          <img
            src="/sparkforge-logo.svg"
            alt="Sparkforge Technologies — Building Intelligent Systems. Engineering What's Next."
          />
        </Link>

        <nav className="nav-links" aria-label="Main navigation">
          {links.map(([name, href]) => (
            <Link href={href} key={href}>
              {name}
            </Link>
          ))}
          <Link className="btn btn-primary" href="/contact">
            Start a project ↗
          </Link>
        </nav>

        <button
          className="mobile-menu"
          type="button"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((current) => !current)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      <nav
        id="mobile-navigation"
        className={open ? "container mobile-nav is-open" : "container mobile-nav"}
        aria-label="Mobile navigation"
        aria-hidden={!open}
        inert={!open}
      >
        {links.map(([name, href]) => (
          <Link href={href} key={href} onClick={() => setOpen(false)}>
            {name}
          </Link>
        ))}
        <Link className="mobile-nav-cta" href="/contact" onClick={() => setOpen(false)}>
          Start a project ↗
        </Link>
      </nav>
    </header>
  );
}
