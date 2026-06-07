import Icon from "./Icon";
import { Button } from "./ui";

export type Topic = {
  title: string;
  author: string;
  category: string;
  replies: number;
  last: string;
};

/** Vue forum réutilisable (jeunes / mentors-intervision). */
export default function Forum({
  topics,
  categories,
}: {
  topics: Topic[];
  categories: string[];
}) {
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {categories.map((c, i) => (
            <button
              key={c}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                i === 0
                  ? "bg-navy text-cream"
                  : "border border-cream-300 bg-white text-navy hover:bg-cream-100"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <Button icon="plus" size="sm">
          Nouveau sujet
        </Button>
      </div>

      <ul className="overflow-hidden rounded-2xl border border-cream-300 bg-white">
        {topics.map((t) => (
          <li
            key={t.title}
            className="flex items-center gap-4 border-b border-cream-200 px-5 py-4 last:border-b-0 transition-colors hover:bg-cream-50"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ocean-50 text-ocean">
              <Icon name="message" className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold text-navy">{t.title}</p>
              <p className="text-xs text-ink-soft">
                {t.category} · ouvert par {t.author}
              </p>
            </div>
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-navy">{t.replies}</p>
              <p className="text-xs text-ink-soft">réponses</p>
            </div>
            <div className="hidden w-24 text-right text-xs text-ink-soft md:block">
              {t.last}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
