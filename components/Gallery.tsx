import Image from "next/image";
import FadeIn from "./FadeIn";
import { gallery, site } from "@/app/content";

export default function Gallery() {
  const [a, b, c, d, e] = gallery.images;

  return (
    <section id="gallery" className="grain relative py-20 md:py-32 px-5 md:px-10 bg-warm/50 overflow-hidden">
      <div className="relative max-w-6xl mx-auto">
        <FadeIn>
          <div className="max-w-2xl mb-10 md:mb-14">
            <span className="inline-block text-[11px] tracking-[0.22em] uppercase text-bronze mb-4">
              {gallery.eyebrow}
            </span>
            <h2 className="font-serif font-light text-[32px] md:text-5xl text-charcoal leading-[1.15] mb-5">
              {gallery.heading}
            </h2>
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-charcoal hover:text-olive transition-colors border-b border-taupe hover:border-olive pb-1"
            >
              Follow on Instagram →
            </a>
          </div>
        </FadeIn>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 md:gap-4">
          <FadeIn className="col-span-2 md:col-span-2 md:row-span-2">
            <div className="relative aspect-[4/5] md:aspect-[1/1] rounded-2xl overflow-hidden group">
              <Image src={a.src} alt={a.alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/20 via-transparent to-transparent" />
            </div>
          </FadeIn>
          <FadeIn delay={0.05}>
            <div className="relative aspect-square rounded-2xl overflow-hidden group">
              <Image src={b.src} alt={b.alt} fill sizes="25vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="relative aspect-square rounded-2xl overflow-hidden group">
              <Image src={c.src} alt={c.alt} fill sizes="25vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
            </div>
          </FadeIn>
          <FadeIn delay={0.15}>
            <div className="relative aspect-square rounded-2xl overflow-hidden group">
              <Image src={d.src} alt={d.alt} fill sizes="25vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
            </div>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="relative aspect-square rounded-2xl overflow-hidden group">
              <Image src={e.src} alt={e.alt} fill sizes="25vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
