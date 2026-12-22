"use client";

import Image from "next/image";
import { useState } from "react";
import { buttonClassName } from "./Button";
import { SITE_COPY } from "@/lib/content";

export default function Header() {
  const [imageFailed, setImageFailed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { header } = SITE_COPY;

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[4.75rem] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="/" className="flex shrink-0 items-center rounded-lg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20">
          {imageFailed ? (
            <span className="text-sm font-extrabold tracking-[0.18em] text-ink">
              {SITE_COPY.fallbackWordmark}
            </span>
          ) : (
            <Image
              src="/logo.png"
              alt={SITE_COPY.brandAlt}
              width={2170}
              height={725}
              priority
              className="h-auto w-[11.5rem] object-contain sm:w-[13.5rem]"
              onError={() => setImageFailed(true)}
            />
          )}
        </a>

        <nav aria-label={header.navigationLabel} className="hidden items-center gap-7 lg:flex">
          {header.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-muted transition-colors hover:text-primary focus-visible:outline-none focus-visible:text-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <a href="/#book" className={`${buttonClassName} min-h-11 rounded-full px-5 py-2.5 text-sm`}>
            {header.cta}
          </a>
        </div>

        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? header.closeMenuLabel : header.openMenuLabel}
          onClick={() => setMenuOpen((current) => !current)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-white text-ink transition hover:border-primary/30 hover:text-primary focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20 lg:hidden"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-6 w-6">
            {menuOpen ? (
              <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <path d="M5 7h14M5 12h14M5 17h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen ? (
        <nav
          id="mobile-navigation"
          aria-label={header.navigationLabel}
          className="absolute inset-x-0 top-full border-b border-line bg-white px-4 pb-5 pt-2 shadow-xl shadow-slate-900/5 lg:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {header.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-4 py-3 text-base font-semibold text-ink transition hover:bg-soft hover:text-primary focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20"
              >
                {link.label}
              </a>
            ))}
            <a
              href="/#book"
              onClick={() => setMenuOpen(false)}
              className={`${buttonClassName} mt-3 w-full rounded-xl`}
            >
              {header.cta}
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
