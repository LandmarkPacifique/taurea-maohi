"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import Icon from "./Icon";
import { Emblem } from "./Logo";
import type { NavLink } from "@/lib/site";

type Props = {
  nav: NavLink[];
  role: string;
  userName: string;
  accent?: "gold" | "navy" | "ocean";
  children: ReactNode;
};

export default function DashboardShell({
  nav,
  role,
  userName,
  accent = "gold",
  children,
}: Props) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const accentBg = {
    gold: "bg-gold text-navy-800",
    navy: "bg-navy text-cream",
    ocean: "bg-ocean text-cream",
  }[accent];

  const isActive = (href: string) =>
    pathname === href || (href !== nav[0].href && pathname.startsWith(href));

  const SidebarContent = (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 px-5 py-5">
        <Emblem className="h-10 w-10" />
        <div className="leading-tight">
          <p className="font-display text-sm font-semibold text-cream">
            Taure&apos;a Maōhi
          </p>
          <span
            className={`mt-0.5 inline-block rounded-full px-2 py-0.5 text-[0.65rem] font-bold uppercase tracking-wide ${accentBg}`}
          >
            {role}
          </span>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-2">
        {nav.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            onClick={() => setOpen(false)}
            className={`block rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors ${
              isActive(l.href)
                ? "bg-cream/10 text-cream"
                : "text-cream-200 hover:bg-cream/5 hover:text-cream"
            }`}
          >
            {l.label}
          </Link>
        ))}
      </nav>

      <div className="border-t border-cream/10 p-3">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-cream-200 hover:bg-cream/5 hover:text-cream"
        >
          <Icon name="logout" className="h-4 w-4" />
          Déconnexion
        </Link>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-[calc(100vh-0px)]">
      {/* Sidebar desktop */}
      <aside className="tapa-bg hidden w-64 shrink-0 lg:block">{SidebarContent}</aside>

      {/* Sidebar mobile */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-navy-900/50"
            onClick={() => setOpen(false)}
          />
          <aside className="tapa-bg absolute left-0 top-0 h-full w-64">
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* Contenu */}
      <div className="flex min-w-0 flex-1 flex-col bg-cream-50">
        <header className="flex items-center gap-3 border-b border-cream-300 bg-cream/80 px-5 py-3 backdrop-blur">
          <button
            onClick={() => setOpen(true)}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-navy hover:bg-navy-50 lg:hidden"
            aria-label="Ouvrir le menu"
          >
            <Icon name="menu" className="h-6 w-6" />
          </button>
          <div className="ml-auto flex items-center gap-3">
            <button
              className="relative inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-navy hover:bg-navy-50"
              aria-label="Notifications"
            >
              <Icon name="bell" className="h-5 w-5" />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-gold" />
            </button>
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-navy text-sm font-semibold text-gold">
                {userName
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
              <span className="hidden text-sm font-semibold text-navy sm:block">
                {userName}
              </span>
            </div>
          </div>
        </header>

        <div className="flex-1 p-5 sm:p-8">{children}</div>
      </div>
    </div>
  );
}

/* Petits blocs réutilisables dans les tableaux de bord */

export function StatCard({
  icon,
  label,
  value,
  sub,
}: {
  icon: React.ComponentProps<typeof Icon>["name"];
  label: string;
  value: string;
  sub?: string;
}) {
  return (
    <div className="rounded-2xl border border-cream-300 bg-white p-5">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-ink-soft">{label}</span>
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-50 text-navy">
          <Icon name={icon} className="h-5 w-5" />
        </span>
      </div>
      <p className="mt-3 font-display text-3xl font-semibold text-navy">{value}</p>
      {sub && <p className="mt-1 text-xs text-ink-soft">{sub}</p>}
    </div>
  );
}

export function Panel({
  title,
  action,
  children,
}: {
  title: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-cream-300 bg-white p-6">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-display text-lg font-semibold text-navy">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

export function DashTitle({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-7">
      <h1 className="font-display text-2xl font-semibold text-navy sm:text-3xl">
        {title}
      </h1>
      {subtitle && <p className="mt-1 text-ink-soft">{subtitle}</p>}
    </div>
  );
}
