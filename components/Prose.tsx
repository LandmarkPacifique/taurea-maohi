import type { ReactNode } from "react";

/**
 * Mise en forme typographique pour les pages de contenu (chartes, mentions
 * légales, articles). Style cohérent sans dépendance @tailwindcss/typography.
 */
export default function Prose({ children }: { children: ReactNode }) {
  return (
    <div className="prose-taurea max-w-none space-y-5 leading-relaxed text-ink-soft [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-navy [&_h3]:mt-6 [&_h3]:font-display [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-navy [&_a]:font-semibold [&_a]:text-ocean-700 [&_a]:underline [&_strong]:text-navy [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6">
      {children}
    </div>
  );
}
