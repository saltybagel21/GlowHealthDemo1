import Image from "next/image";
import FadeIn from "./FadeIn";
import { about, aboutImage } from "@/app/content";

const principleColors = ["bronze", "sage", "olive", "terracotta"] as const;

export default function About() {
  return (
    <section id="about" className="grain relative py-20 md:py-32 px-5 md:px-10 bg-warm/50 overflow-hidden">
      <svg
        aria-hidden="true"
        className="absolute -top-24 -right-16 w-72 h-72 text-bronze/8 pointer-events-none hidden md:block"
        viewBox="0 0 200 200"
        fill="currentColor"
      >
        <path d="M100 20 C 130 50, 160 70, 180 100 C 160 130, 130 150, 100 180 C 70 150, 40 130, 20 100 C 40 70, 70 50, 100 20 Z" />
      </svg>

      <div className="relative max-w-6xl mx-auto">
        <FadeIn>
          <div className="max-w-2xl mb-12 md:mb-16">
            <span className="inline-block text-[11px] tracking-[0.22em] uppercase text-bronze mb-4">
              {about.eyebrow}
            </span>
            <h2 className="font-serif font-light text-[32px] md:text-5xl text-charcoal leading-[1.15]">
              Considered, evidence-based aesthetic medicine.
            </h2>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-5 gap-8 md:gap-16 items-center">
          <FadeIn className="md:col-span-2">
            <div className="relative">
              <div className="absolute -inset-3 rounded-3xl bg-sage/10 -z-10" />
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-warm shadow-[0_30px_60px_-25px_rgba(42,40,38,0.3)]">
                <Image
                  src={aboutImage.src}
                  alt={aboutImage.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bronze/10 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.1} className="md:col-span-3 space-y-5">
            <div>
              <h3 className="font-serif text-[26px] md:text-4xl text-charcoal">{about.name}</h3>
              <p className="text-[11px] tracking-[0.22em] uppercase text-bronze mt-2">
                {about.title}
              </p>
            </div>
            {about.paragraphs.map((p, i) => (
              <p key={i} className="text-muted text-[15px] md:text-base leading-relaxed">
                {p}
              </p>
            ))}
          </FadeIn>
        </div>

        <FadeIn delay={0.2}>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7 md:gap-10 mt-16 md:mt-24 pt-12 md:pt-16 border-t border-taupe/60">
            {about.principles.map((p, i) => {
              const color = principleColors[i];
              return (
                <div key={p.label}>
                  <div className={`w-8 h-px mb-4 ${
                    color === "bronze" ? "bg-bronze" :
                    color === "sage" ? "bg-sage" :
                    color === "olive" ? "bg-olive" : "bg-terracotta"
                  }`} />
                  <h4 className="font-serif text-lg md:text-xl text-charcoal mb-2.5">{p.label}</h4>
                  <p className="text-muted text-[13px] md:text-sm leading-relaxed">{p.copy}</p>
                </div>
              );
            })}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
