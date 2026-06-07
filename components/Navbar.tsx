"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Logo from "./Logo";
import Icon from "./Icon";
import { mainNav, adhesionNav } from "@/lib/site";
import { Button } from "./ui";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [adhesionOpen, setAdhesionOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b border-cream-300 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-5 py-3 sm:px-8">
        <Logo />

        {/* Navigation desktop */}
        <nav className="ml-auto hidden items-center gap-1 lg:flex">
          {mainNav.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-full px-3 py-2 text-sm font-semibold transition-colors duration-200 ${
                isActive(link.href)
                  ? "bg-navy text-cream"
                  : "text-navy hover:bg-navy-50"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Actions desktop */}
        <div className="ml-auto hidden items-center gap-2 lg:ml-2 lg:flex">
          <SearchBox />

          {/* Menu Adhésion */}
          <div
            className="relative"
            onMouseLeave={() => setAdhesionOpen(false)}
          >
            <button
              onClick={() => setAdhesionOpen((v) => !v)}
              onMouseEnter={() => setAdhesionOpen(true)}
              aria-expanded={adhesionOpen}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-gold px-4 py-2 text-sm font-semibold text-navy-800 transition-colors duration-200 hover:bg-gold-300"
            >
              Adhérer
              <Icon name="chevronDown" className="h-4 w-4" />
            </button>
            {adhesionOpen && (
              <div className="absolute right-0 top-full w-72 pt-2">
                <div className="rounded-2xl border border-cream-300 bg-white p-2 shadow-xl shadow-navy/10">
                  {adhesionNav.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="block rounded-xl px-3 py-2.5 transition-colors hover:bg-cream-100"
                    >
                      <span className="block text-sm font-semibold text-navy">
                        {link.label}
                      </span>
                      <span className="block text-xs text-ink-soft">
                        {link.description}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/connexion"
            className="inline-flex items-center gap-1.5 rounded-full border-2 border-navy px-4 py-1.5 text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-cream"
          >
            <Icon name="lock" className="h-4 w-4" />
            Connexion
          </Link>
        </div>

        {/* Bouton menu mobile */}
        <button
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Ouvrir le menu"
          aria-expanded={mobileOpen}
          className="ml-auto inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl text-navy hover:bg-navy-50 lg:hidden"
        >
          <Icon name={mobileOpen ? "close" : "menu"} className="h-6 w-6" />
        </button>
      </div>

      {/* Panneau mobile */}
      {mobileOpen && (
        <div className="border-t border-cream-300 bg-cream lg:hidden">
          <div className="mx-auto max-w-6xl space-y-1 px-5 py-4">
            <form action="/recherche" className="mb-3">
              <div className="flex items-center gap-2 rounded-full border border-cream-300 bg-white px-4 py-2">
                <Icon name="search" className="h-4 w-4 text-ink-soft" />
                <input
                  name="q"
                  placeholder="Rechercher sur le site…"
                  className="w-full bg-transparent text-sm outline-none"
                />
              </div>
            </form>
            {mainNav.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`block rounded-xl px-4 py-2.5 text-sm font-semibold ${
                  isActive(link.href)
                    ? "bg-navy text-cream"
                    : "text-navy hover:bg-navy-50"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="my-3 border-t border-cream-300" />
            {adhesionNav.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block rounded-xl px-4 py-2 text-sm font-semibold text-gold-700 hover:bg-gold-50"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3">
              <Button href="/connexion" variant="outline" icon="lock" className="w-full">
                Connexion
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function SearchBox() {
  return (
    <form action="/recherche" className="hidden xl:block">
      <div className="flex items-center gap-2 rounded-full border border-cream-300 bg-white px-3 py-1.5 focus-within:border-gold">
        <Icon name="search" className="h-4 w-4 text-ink-soft" />
        <input
          name="q"
          placeholder="Rechercher…"
          aria-label="Rechercher sur le site"
          className="w-32 bg-transparent text-sm outline-none placeholder:text-ink-soft/60"
        />
      </div>
    </form>
  );
}
