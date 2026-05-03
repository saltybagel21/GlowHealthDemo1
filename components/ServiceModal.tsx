"use client";

import { useEffect } from "react";
import Image from "next/image";
import type { ServiceItem } from "@/app/content";
import { site } from "@/app/content";

type Props = {
  service: ServiceItem | null;
  index: number;
  onClose: () => void;
};

export default function ServiceModal({ service, index, onClose }: Props) {
  useEffect(() => {
    if (!service) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      className="modal-backdrop fixed inset-0 z-[100] bg-charcoal/55 backdrop-blur-sm flex items-center justify-center p-4 md:p-8 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
    >
      <div
        className="modal-panel relative bg-cream rounded-3xl max-w-3xl w-full my-auto overflow-hidden shadow-[0_40px_120px_-40px_rgba(42,40,38,0.5)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          aria-label="Close"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-cream/90 backdrop-blur flex items-center justify-center text-charcoal hover:bg-cream transition-colors border border-taupe/40"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 6L18 18M6 18L18 6" />
          </svg>
        </button>

        {/* Hero image */}
        <div className="relative w-full aspect-[16/9] md:aspect-[2/1]">
          <Image
            src={service.image}
            alt={service.name}
            fill
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-cream via-cream/30 to-transparent" />
          <div className="absolute bottom-5 left-6 md:left-10">
            <div className="text-[11px] tracking-[0.22em] uppercase text-bronze mb-2">
              0{index + 1} · Treatment
            </div>
            <h2 id="service-modal-title" className="font-serif font-light text-3xl md:text-4xl text-charcoal leading-[1.1]">
              {service.name}
            </h2>
          </div>
        </div>

        {/* Body */}
        <div className="px-6 md:px-10 pt-6 pb-8 md:pb-10 space-y-7">
          <p className="text-muted text-[15px] leading-relaxed">
            {service.description}
          </p>

          <div className="hairline" />

          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <div className="text-[10px] tracking-[0.22em] uppercase text-bronze mb-2">
                Duration
              </div>
              <div className="text-charcoal text-sm">{service.duration}</div>
            </div>
            <div>
              <div className="text-[10px] tracking-[0.22em] uppercase text-bronze mb-2">
                Best for
              </div>
              <div className="flex flex-wrap gap-1.5">
                {service.bestFor.map((b) => (
                  <span
                    key={b}
                    className="text-xs px-2.5 py-1 rounded-full bg-sage/10 text-sage border border-sage/25"
                  >
                    {b}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="hairline" />

          <div>
            <div className="text-[10px] tracking-[0.22em] uppercase text-bronze mb-4">
              Pricing
            </div>
            <ul className="space-y-2.5">
              {service.pricing.map((p) => (
                <li
                  key={p.label}
                  className="flex items-baseline justify-between gap-4 text-sm border-b border-taupe/40 pb-2.5 last:border-0"
                >
                  <span className="text-charcoal">{p.label}</span>
                  <span className="font-serif text-lg text-olive whitespace-nowrap">
                    {p.price}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <a
              href={site.bookingUrl}
              className="flex-1 text-center px-6 py-3 rounded-full bg-olive text-cream text-sm hover:bg-olive-hover transition-colors"
            >
              Enquire about this treatment
            </a>
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center px-6 py-3 rounded-full border border-taupe text-charcoal text-sm hover:border-olive hover:text-olive transition-colors"
            >
              WhatsApp Dr. Claudia
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
