import Image from "next/image";
import { site } from "@/app/content";

export default function Footer() {
  return (
    <footer className="border-t border-taupe/50 py-10 px-5 md:px-10">
      <div className="max-w-7xl mx-auto flex flex-col items-center md:flex-row md:items-center md:justify-between gap-6 text-center md:text-left">
        <a href="#welcome" aria-label="Glow Health & Aesthetics — home" className="shrink-0">
          <Image
            src="/brand/logo.png"
            alt="Glow Health & Aesthetics"
            width={547}
            height={204}
            className="h-12 w-auto object-contain"
            style={{
              filter: "brightness(0) saturate(100%) invert(13%) sepia(8%) saturate(642%) hue-rotate(8deg) brightness(96%) contrast(86%)",
            }}
          />
        </a>
        <p className="text-xs text-muted order-3 md:order-2">
          © {new Date().getFullYear()} Glow Health & Aesthetics. All rights reserved.
        </p>
        <div className="flex items-center gap-5 text-xs order-2 md:order-3">
          <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-olive transition-colors">
            Instagram
          </a>
          <a href={site.tiktok} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-olive transition-colors">
            TikTok
          </a>
          <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-olive transition-colors">
            Facebook
          </a>
        </div>
      </div>
    </footer>
  );
}
