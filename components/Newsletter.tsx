"use client";

import { useState } from "react";
import Icon from "./Icon";

export default function Newsletter() {
  const [done, setDone] = useState(false);

  return (
    <div>
      <p className="text-sm font-semibold text-cream">Newsletter</p>
      <p className="mt-1 text-xs text-cream-200">
        Actualités, événements et opportunités de mentorat.
      </p>
      {done ? (
        <p className="mt-3 flex items-center gap-2 rounded-lg bg-gold/20 px-3 py-2 text-sm text-gold-100">
          <Icon name="check" className="h-4 w-4" />
          Merci ! Vérifiez votre boîte mail pour confirmer.
        </p>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setDone(true);
          }}
          className="mt-3 flex gap-2"
        >
          <label htmlFor="newsletter-email" className="sr-only">
            Votre adresse e-mail
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            placeholder="vous@exemple.pf"
            className="w-full rounded-full border border-cream/20 bg-cream/10 px-4 py-2 text-sm text-cream placeholder:text-cream-200/60 outline-none focus:border-gold"
          />
          <button
            type="submit"
            className="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full bg-gold px-4 py-2 text-sm font-semibold text-navy-800 transition-colors hover:bg-gold-300"
          >
            <Icon name="arrowRight" className="h-4 w-4" />
          </button>
        </form>
      )}
    </div>
  );
}
