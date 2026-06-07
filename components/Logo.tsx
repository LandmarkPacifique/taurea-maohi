import Link from "next/link";

/**
 * Emblème + mot-symbole de l'association.
 * L'emblème SVG (soleil rayonnant, pirogue, oiseau) reprend l'esprit du logo.
 * Pour utiliser le logo officiel : déposez-le dans `public/logo.png`
 * et remplacez <Emblem/> par <Image src="/logo.png" ... />.
 */
export function Emblem({ className = "h-11 w-11" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      role="img"
      aria-label="Emblème Taure'a Maōhi Transformers"
    >
      {/* Soleil rayonnant */}
      <g stroke="var(--color-gold)" strokeWidth="2.4" strokeLinecap="round">
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i * 30 * Math.PI) / 180;
          // Arrondi déterministe pour éviter toute différence d'hydratation.
          const r = (n: number) => Number(n.toFixed(3));
          return (
            <line
              key={i}
              x1={r(32 + 16 * Math.cos(a))}
              y1={r(28 + 16 * Math.sin(a))}
              x2={r(32 + 23 * Math.cos(a))}
              y2={r(28 + 23 * Math.sin(a))}
            />
          );
        })}
      </g>
      {/* Oiseau stylisé */}
      <path
        d="M22 21.5c4.5-4.8 10.5-5.6 15.4-2.6.9.5 1.8.4 2.7-.2-1 2.3-3 3-5 2.8 1.8 1.4 2 3.4 1.2 5.5-1.1-2-2.8-2.9-4.9-3-3.2-.2-6.4.9-9.6 2.4.3-2.1.2-3.6.2-4.9z"
        fill="var(--color-navy)"
      />
      {/* Pirogue */}
      <path
        d="M14 42c5 3.4 11 5.1 18 5.1S44.9 45.4 50 42l-2.4 5.4c-4.7 2.8-9.9 4.2-15.6 4.2S21.1 50.2 16.4 47.4L14 42z"
        fill="var(--color-navy)"
      />
      {/* Vagues */}
      <path
        d="M12 54c3-2.2 5.5-2.2 8.5 0s5.5 2.2 8.5 0 5.5-2.2 8.5 0 5.5 2.2 8.5 0"
        fill="none"
        stroke="var(--color-ocean)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Logo({
  className = "",
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  return (
    <Link
      href="/"
      className={`group flex items-center gap-3 ${className}`}
      aria-label="Taure'a Maōhi Transformers — accueil"
    >
      <Emblem />
      {!compact && (
        <span className="flex flex-col leading-tight">
          <span className="font-display text-lg font-semibold text-navy">
            Taure&apos;a Maōhi
          </span>
          <span className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-gold-600">
            Transformers
          </span>
        </span>
      )}
    </Link>
  );
}
