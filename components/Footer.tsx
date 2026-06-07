import Link from "next/link";
import { Emblem } from "./Logo";
import Icon from "./Icon";
import { site, mainNav, adhesionNav, legalNav } from "@/lib/site";
import { Container } from "./ui";
import Newsletter from "./Newsletter";

export default function Footer() {
  return (
    <footer className="tapa-bg text-cream-200">
      <Container className="py-14">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Marque + newsletter */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <Emblem className="h-12 w-12" />
              <div className="leading-tight">
                <p className="font-display text-lg font-semibold text-cream">
                  Taure&apos;a Maōhi
                </p>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                  Transformers
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed">
              {site.tagline}. Une association de mentorat au service de la
              jeunesse māʻohi.
            </p>
            <div className="mt-6">
              <Newsletter />
            </div>
          </div>

          {/* Plan du site */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold uppercase tracking-wide text-cream">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              {mainNav.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-gold">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Adhésion */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wide text-cream">
              Rejoindre
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              {adhesionNav.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-gold">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/connexion" className="hover:text-gold">
                  Connexion / Espaces privés
                </Link>
              </li>
              <li>
                <Link href="/aide" className="hover:text-gold">
                  Support &amp; aide
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wide text-cream">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Icon name="mapPin" className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                {site.address}
              </li>
              <li className="flex items-center gap-2">
                <Icon name="mail" className="h-4 w-4 shrink-0 text-gold" />
                <a href={`mailto:${site.email}`} className="hover:text-gold">
                  {site.email}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Icon name="phone" className="h-4 w-4 shrink-0 text-gold" />
                <a href={`tel:${site.phone}`} className="hover:text-gold">
                  {site.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-cream/15 pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. Tous droits réservés.
          </p>
          <ul className="flex flex-wrap gap-x-4 gap-y-2">
            {legalNav.slice(0, 6).map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-gold">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
