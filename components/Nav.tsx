"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { nav, site } from "@/app/content";

function InstagramIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "bg-cream/90 backdrop-blur-md border-b border-taupe/40"
          : "bg-cream/30 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10 h-16 md:h-24 flex items-center justify-between gap-4">
        <a
          href="#welcome"
          className="flex items-center gap-2 shrink-0"
          aria-label="Glow Health & Aesthetics — home"
        >
          <Image
            src="/brand/logo.png"
            alt="Glow Health & Aesthetics"
            width={547}
            height={204}
            priority
            className="h-10 md:h-14 w-auto object-contain"
            style={{
              filter: "brightness(0) saturate(100%) invert(13%) sepia(8%) saturate(642%) hue-rotate(8deg) brightness(96%) contrast(86%)",
            }}
          />
        </a>

        <div className="hidden md:flex items-center gap-7 lg:gap-9">
          {nav.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[13px] tracking-wide text-charcoal/75 hover:text-olive transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4 shrink-0">
          <a
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="text-charcoal/65 hover:text-bronze transition-colors"
          >
            <InstagramIcon />
          </a>
          <a
            href={site.bookingUrl}
            className="inline-flex items-center text-[13px] tracking-wide px-5 py-2 rounded-full bg-olive text-cream hover:bg-olive-hover transition-colors"
          >
            Book Now
          </a>
        </div>

        <div className="md:hidden flex items-center gap-3">
          <a
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="text-charcoal/70 hover:text-bronze transition-colors"
          >
            <InstagramIcon />
          </a>
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="text-charcoal p-2 -mr-2"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              {open ? (
                <path d="M6 6L18 18M6 18L18 6" />
              ) : (
                <>
                  <path d="M4 8H20" />
                  <path d="M4 16H20" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-cream border-t border-taupe/40 px-5 py-6 flex flex-col gap-1">
          {nav.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="py-2.5 text-charcoal/85 hover:text-olive transition-colors text-[15px]"
            >
              {l.label}
            </a>
          ))}
          <a
            href={site.bookingUrl}
            onClick={() => setOpen(false)}
            className="mt-3 text-center px-5 py-3 rounded-full bg-olive text-cream text-sm"
          >
            Book Now
          </a>
        </div>
      )}
    </nav>
  );
}
