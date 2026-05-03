"use client";

import { useState } from "react";
import Image from "next/image";
import FadeIn from "./FadeIn";
import ServiceModal from "./ServiceModal";
import { services, site } from "@/app/content";

export default function Services() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section id="services" className="relative py-20 md:py-32 px-5 md:px-10 overflow-hidden">
      {/* Soft botanical accent — desktop only, decorative */}
      <svg
        aria-hidden="true"
        className="absolute -top-20 -right-20 w-80 h-80 text-sage/10 hidden md:block pointer-events-none"
        viewBox="0 0 200 200"
        fill="currentColor"
      >
        <path d="M100 20 C 130 50, 160 70, 180 100 C 160 130, 130 150, 100 180 C 70 150, 40 130, 20 100 C 40 70, 70 50, 100 20 Z" />
      </svg>

      <div className="relative max-w-6xl mx-auto">
        <FadeIn>
          <div className="max-w-2xl mb-12 md:mb-16">
            <span className="inline-block text-[11px] tracking-[0.22em] uppercase text-bronze mb-4">
              {services.eyebrow}
            </span>
            <h2 className="font-serif font-light text-[32px] md:text-5xl text-charcoal leading-[1.15] mb-5">
              {services.heading}
            </h2>
            <p className="text-muted text-[15px] md:text-base leading-relaxed">
              {services.intro}
            </p>
          </div>
        </FadeIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
          {services.items.map((s, i) => (
            <FadeIn key={s.name} delay={Math.min(i, 5) * 0.04}>
              <button
                type="button"
                onClick={() => setOpenIdx(i)}
                className="group relative w-full text-left rounded-2xl overflow-hidden h-56 md:h-72 transition-all duration-500 hover:-translate-y-[3px] focus:outline-none focus-visible:ring-2 focus-visible:ring-olive focus-visible:ring-offset-2 focus-visible:ring-offset-cream shadow-[0_4px_20px_-8px_rgba(42,40,38,0.12)] hover:shadow-[0_20px_40px_-15px_rgba(42,40,38,0.25)]"
              >
                {/* Photographic background — always visible */}
                <Image
                  src={s.image}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                />

                {/* Cream wash gradient — readable text, premium feel */}
                <div className="absolute inset-0 bg-gradient-to-t from-cream via-cream/85 to-cream/35" />
                <div className="absolute inset-0 bg-gradient-to-br from-bronze/[0.08] via-transparent to-sage/[0.08]" />

                {/* Content */}
                <div className="relative h-full p-6 md:p-7 flex flex-col">
                  <div className="flex items-center justify-between">
                    <div className="text-[10px] tracking-[0.22em] uppercase text-bronze">
                      0{i + 1}
                    </div>
                    <div className="w-7 h-7 rounded-full border border-taupe/70 group-hover:border-olive group-hover:bg-olive flex items-center justify-center transition-all duration-300">
                      <svg
                        width="11"
                        height="11"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="text-charcoal/60 group-hover:text-cream transition-colors"
                      >
                        <path d="M5 12H19M19 12L12 5M19 12L12 19" />
                      </svg>
                    </div>
                  </div>

                  <h3 className="mt-auto font-serif text-[22px] md:text-2xl text-charcoal leading-tight">
                    {s.name}
                  </h3>
                  <p className="mt-1.5 text-muted text-[13px] leading-relaxed line-clamp-2">
                    {s.blurb}
                  </p>

                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="text-[10px] tracking-[0.22em] uppercase text-sage">From</span>
                    <span className="font-serif text-[15px] text-olive">
                      {s.pricing[0].price}
                    </span>
                  </div>
                </div>
              </button>
            </FadeIn>
          ))}
        </div>

        <FadeIn>
          <div className="mt-10 md:mt-14">
            <a
              href={site.bookingUrl}
              className="text-sm text-charcoal hover:text-olive transition-colors border-b border-taupe hover:border-olive pb-1"
            >
              Enquire about a custom protocol →
            </a>
          </div>
        </FadeIn>
      </div>

      <ServiceModal
        service={openIdx !== null ? services.items[openIdx] : null}
        index={openIdx ?? 0}
        onClose={() => setOpenIdx(null)}
      />
    </section>
  );
}
