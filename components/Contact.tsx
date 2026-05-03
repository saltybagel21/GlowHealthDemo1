import FadeIn from "./FadeIn";
import Button from "./Button";
import { contact, site } from "@/app/content";

export default function Contact() {
  return (
    <section id="contact" className="warm-wash relative py-20 md:py-32 px-5 md:px-10 overflow-hidden">
      <svg
        aria-hidden="true"
        className="absolute -bottom-24 -right-24 w-80 h-80 text-sage/8 pointer-events-none hidden md:block"
        viewBox="0 0 200 200"
        fill="currentColor"
      >
        <path d="M100 20 C 130 50, 160 70, 180 100 C 160 130, 130 150, 100 180 C 70 150, 40 130, 20 100 C 40 70, 70 50, 100 20 Z" />
      </svg>

      <div className="relative max-w-6xl mx-auto">
        <FadeIn>
          <div className="max-w-2xl mb-12 md:mb-16">
            <span className="inline-block text-[11px] tracking-[0.22em] uppercase text-bronze mb-4">
              {contact.eyebrow}
            </span>
            <h2 className="font-serif font-light text-[32px] md:text-5xl text-charcoal leading-[1.15]">
              {contact.heading}
            </h2>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-start">
          <FadeIn>
            <div className="space-y-6">
              {contact.locations.map((l, i) => (
                <div
                  key={l.name}
                  className={`pl-5 border-l-2 ${i === 0 ? "border-bronze/60" : "border-sage/60"}`}
                >
                  <h3 className="font-serif text-xl text-charcoal">{l.name}</h3>
                  <p className="text-muted text-sm mt-1">{l.address}</p>
                  <div className="flex flex-wrap items-baseline gap-x-3 mt-2">
                    <span className="text-[11px] tracking-[0.22em] uppercase text-bronze">
                      {l.hours}
                    </span>
                    <span className="text-xs text-muted">·</span>
                    <span className="text-xs text-muted tracking-wide">{l.time}</span>
                  </div>
                </div>
              ))}
              <div className="pl-5 border-l-2 border-taupe/50">
                <p className="text-muted text-sm italic">{contact.saturday}</p>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="bg-cream/85 backdrop-blur-sm rounded-3xl p-7 md:p-10 border border-taupe/50 shadow-[0_30px_60px_-30px_rgba(42,40,38,0.2)]">
              <h3 className="font-serif text-2xl md:text-3xl text-charcoal mb-2">
                Reach out
              </h3>
              <p className="text-muted text-sm mb-7">
                {contact.responseTime}
              </p>

              <div className="space-y-5">
                <div className="flex flex-col gap-1">
                  <span className="text-[11px] tracking-[0.22em] uppercase text-bronze">
                    Phone
                  </span>
                  <a
                    href={`tel:${site.phone.replace(/\s/g, "")}`}
                    className="text-charcoal hover:text-olive transition-colors"
                  >
                    {site.phoneDisplay}
                  </a>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[11px] tracking-[0.22em] uppercase text-bronze">
                    Email
                  </span>
                  <a
                    href={`mailto:${site.email}`}
                    className="text-charcoal hover:text-olive transition-colors break-all"
                  >
                    {site.email}
                  </a>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 mt-8">
                <Button href={site.whatsapp} external>
                  WhatsApp
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12H19M19 12L12 5M19 12L12 19" />
                  </svg>
                </Button>
                <Button href={`mailto:${site.email}`} variant="ghost">
                  Email
                </Button>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
