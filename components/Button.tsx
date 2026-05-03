import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "ghost";

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  external?: boolean;
};

export default function Button({ href, children, variant = "primary", external = false }: Props) {
  const base =
    "inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm tracking-wide transition-all duration-300";
  const styles =
    variant === "primary"
      ? "bg-olive text-cream hover:bg-olive-hover hover:translate-y-[-1px]"
      : "border border-taupe text-charcoal hover:border-olive hover:text-olive";

  const className = `${base} ${styles}`;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
