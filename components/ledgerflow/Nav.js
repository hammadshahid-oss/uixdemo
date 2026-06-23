"use client";

import { useEffect, useState } from "react";
import { Logo, Menu, Close, ArrowRight } from "./Icons";
import ThemeToggle from "./ThemeToggle";

const LINKS = [
  { href: "#features", label: "Features" },
  { href: "#how", label: "How it works" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-30 border-b transition-colors duration-200 ${
        scrolled
          ? "border-border bg-bg/80 backdrop-blur-md"
          : "border-transparent bg-bg/0"
      }`}
    >
      <nav className="edge flex h-16 items-center justify-between" aria-label="Primary">
        <a
          href="#top"
          className="focus-ring flex items-center gap-2 rounded-md font-display text-lg text-fg"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-on-primary">
            <Logo width={20} height={20} />
          </span>
          LedgerFlow
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="focus-ring rounded-md px-3 py-2 text-sm font-medium text-fg-muted transition-colors duration-200 hover:text-fg"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          <a
            href="#signin"
            className="focus-ring rounded-lg px-3 py-2 text-sm font-medium text-fg-muted transition-colors duration-200 hover:text-fg"
          >
            Sign in
          </a>
          <a href="#start" className="btn-primary">
            Start free
            <ArrowRight width={16} height={16} />
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-surface text-fg"
          >
            {open ? <Close width={20} height={20} /> : <Menu width={20} height={20} />}
          </button>
        </div>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className="animate-fade-in border-t border-border bg-bg md:hidden"
        >
          <ul className="edge flex flex-col gap-1 py-4">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="focus-ring block rounded-lg px-3 py-3 text-base font-medium text-fg transition-colors hover:bg-surface-2"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="mt-2 flex flex-col gap-2">
              <a
                href="#signin"
                onClick={() => setOpen(false)}
                className="btn-secondary w-full"
              >
                Sign in
              </a>
              <a href="#start" onClick={() => setOpen(false)} className="btn-primary w-full">
                Start free
                <ArrowRight width={16} height={16} />
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
