import Link from "next/link";
import Image from "next/image";

/**
 * Logo officiel de l'association.
 * Le fichier doit être présent dans `public/logo.png`.
 * Le nom `Emblem` est conservé pour que toutes les utilisations existantes
 * (pied de page, espaces privés, hero, 404…) basculent automatiquement.
 */
export function Emblem({
  className = "h-11 w-11",
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  // Badge circulaire crème : se fond sur fond clair, net sur fond marine.
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-cream ${className}`}
    >
      <Image
        src="/logo.png"
        alt="Logo Taure'a Maōhi Transformers"
        width={512}
        height={512}
        priority={priority}
        className="h-full w-full object-contain"
      />
    </span>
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
      <Emblem className="h-12 w-12" priority />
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
