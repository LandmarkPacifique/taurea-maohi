import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Container } from "@/components/ui";
import { Emblem } from "@/components/Logo";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex flex-1 items-center">
        <Container className="py-20 text-center">
          <Emblem className="mx-auto h-16 w-16" />
          <p className="mt-6 font-display text-6xl font-semibold text-navy">404</p>
          <h1 className="mt-2 font-display text-2xl font-semibold text-navy">
            Page introuvable
          </h1>
          <p className="mx-auto mt-3 max-w-md text-ink-soft">
            La page que vous cherchez n&apos;existe pas ou a été déplacée.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/"
              className="rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-cream hover:bg-navy-700"
            >
              Retour à l&apos;accueil
            </Link>
            <Link
              href="/contact"
              className="rounded-full border-2 border-navy px-5 py-2 text-sm font-semibold text-navy hover:bg-navy hover:text-cream"
            >
              Nous contacter
            </Link>
          </div>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
