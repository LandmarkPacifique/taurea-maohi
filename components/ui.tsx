import Link from "next/link";
import type { ReactNode } from "react";
import Icon, { type IconName } from "./Icon";

/* ------------------------------------------------------------------ */
/* Conteneur                                                           */
/* ------------------------------------------------------------------ */
export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Bouton (rendu en <Link> ou <button>)                                */
/* ------------------------------------------------------------------ */
type Variant = "primary" | "secondary" | "outline" | "ghost" | "gold";

const variants: Record<Variant, string> = {
  primary:
    "bg-navy text-cream hover:bg-navy-700 shadow-sm shadow-navy/20",
  gold: "bg-gold text-navy-800 hover:bg-gold-300 shadow-sm shadow-gold/30 font-semibold",
  secondary: "bg-cream-100 text-navy hover:bg-cream-200 border border-cream-300",
  outline: "border-2 border-navy text-navy hover:bg-navy hover:text-cream",
  ghost: "text-navy hover:bg-navy-50",
};

type ButtonBaseProps = {
  children: ReactNode;
  variant?: Variant;
  size?: "sm" | "md" | "lg";
  icon?: IconName;
  className?: string;
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  icon,
  href,
  className = "",
  ...rest
}: ButtonBaseProps &
  ({ href: string } | { href?: undefined }) &
  React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-200 cursor-pointer ${variants[variant]} ${sizes[size]} ${className}`;
  const content = (
    <>
      {children}
      {icon && <Icon name={icon} className="h-4 w-4" />}
    </>
  );
  if (href) {
    return (
      <Link href={href} className={cls}>
        {content}
      </Link>
    );
  }
  return (
    <button className={cls} {...rest}>
      {content}
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Badge / étiquette                                                   */
/* ------------------------------------------------------------------ */
export function Badge({
  children,
  tone = "navy",
}: {
  children: ReactNode;
  tone?: "navy" | "gold" | "ocean" | "cream";
}) {
  const tones = {
    navy: "bg-navy-50 text-navy-700",
    gold: "bg-gold-50 text-gold-700",
    ocean: "bg-ocean-50 text-ocean-700",
    cream: "bg-cream-200 text-navy-700",
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* En-tête de section                                                  */
/* ------------------------------------------------------------------ */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  className = "",
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={`${align === "center" ? "mx-auto text-center" : ""} max-w-2xl ${className}`}
    >
      {eyebrow && (
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-gold-600">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-3xl font-semibold text-navy text-balance sm:text-4xl">
        {title}
      </h2>
      {intro && (
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">{intro}</p>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Carte feature                                                       */
/* ------------------------------------------------------------------ */
export function FeatureCard({
  icon,
  title,
  children,
}: {
  icon: IconName;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="group rounded-2xl border border-cream-300 bg-white/70 p-6 transition-colors duration-200 hover:border-gold-200 hover:bg-white">
      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-gold">
        <Icon name={icon} className="h-6 w-6" />
      </div>
      <h3 className="font-display text-xl font-semibold text-navy">{title}</h3>
      <p className="mt-2 leading-relaxed text-ink-soft">{children}</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Bandeau décoratif vagues                                            */
/* ------------------------------------------------------------------ */
export function WaveDivider({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1200 60"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0 30 C150 0 300 0 450 30 S750 60 900 30 1050 0 1200 30 V60 H0 Z"
        fill="currentColor"
      />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* En-tête de page interne                                             */
/* ------------------------------------------------------------------ */
export function PageHero({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  children?: ReactNode;
}) {
  return (
    <section className="tapa-bg relative overflow-hidden text-cream">
      <Container className="relative z-10 py-16 sm:py-20">
        {eyebrow && (
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-gold">
            {eyebrow}
          </p>
        )}
        <h1 className="max-w-3xl font-display text-4xl font-semibold text-balance sm:text-5xl">
          {title}
        </h1>
        {intro && (
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-cream-200">
            {intro}
          </p>
        )}
        {children && <div className="mt-8">{children}</div>}
      </Container>
      <WaveDivider className="block h-8 w-full text-cream sm:h-10" />
    </section>
  );
}
