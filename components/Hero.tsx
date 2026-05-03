import Image from "next/image";
import Button from "./Button";
import FadeIn from "./FadeIn";
import { hero } from "@/app/content";

export default function Hero() {
  return (
    <section
      id="welcome"
      className="warm-wash relative pt-28 md:pt-40 pb-16 md:pb-28 px-5 md:px-10 overflow-hidden"
    >
      <svg
        aria-hidden="true"
        className="absolute -bottom-32 -left-32 w-[28rem] h-[28rem] text-sage/10 pointer-events-none"
        viewBox="0 0 200 200"
        fill="currentColor"
      >
        <path d="M100 20 C 130 50, 160 70, 180 100 C 160 130, 130 150, 100 180 C 70 150, 40 130, 20 100 C 40 70, 70 50, 100 20 Z" />
      </svg>

      <div className="relative max-w-7xl mx-auto grid md:grid-cols-2 gap-10 md:gap-20 items-center">
        <FadeIn>
          <div className="space-y-6 md:space-y-7 max-w-xl">
            <span className="inline-block px-4 py-1.5 rounded-full bg-bronze text-cream text-[10px] tracking-[0.22em] uppercase font-medium">
              {hero.eyebrow}
            </span>
            <h1 className="font-serif font-light text-[34px] md:text-5xl lg:text-6xl leading-[1.1] text-charcoal">
              {hero.heading}
            </h1>
            <p className="text-muted text-[15px] md:text-[17px] leading-relaxed">
              {hero.body}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button href={hero.ctaHref}>
                {hero.ctaLabel}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12H19M19 12L12 5M19 12L12 19" />
                </svg>
              </Button>
              <Button href="#services" variant="ghost">
                View Treatments
              </Button>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.15}>
          <div className="relative">
            <div className="absolute -inset-3 md:-inset-4 rounded-[2rem] bg-sage/8 -z-10 hidden md:block" />

            <div className="relative aspect-[5/4] rounded-3xl overflow-hidden bg-warm shadow-[0_30px_80px_-30px_rgba(42,40,38,0.3)]">
              <Image
                src={hero.image}
                alt={hero.imageAlt}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-bronze/10 via-transparent to-transparent pointer-events-none" />
            </div>

            <div className="absolute -bottom-5 -right-3 md:-right-8 bg-cream rounded-2xl shadow-[0_20px_50px_-20px_rgba(42,40,38,0.3)] px-4 py-3 md:px-5 md:py-4 flex items-center gap-3 border border-taupe/40">
              <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-bronze/15 flex items-center justify-center shrink-0">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9b7c5e" strokeWidth="1.5">
                  <path d="M12 2L14.5 8.5L21 9L16 14L17.5 21L12 17.5L6.5 21L8 14L3 9L9.5 8.5L12 2Z" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <div className="font-serif text-charcoal text-sm md:text-base leading-tight">{hero.badgeTitle}</div>
                <div className="text-[9px] md:text-[10px] tracking-[0.2em] uppercase text-muted mt-0.5">
                  {hero.badgeSubtitle}
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
