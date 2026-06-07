import { DashTitle, Panel } from "@/components/DashboardShell";
import { Button, Badge } from "@/components/ui";
import Icon from "@/components/Icon";
import { posts, events } from "@/lib/content";

export default function AdminContenuPage() {
  return (
    <>
      <DashTitle
        title="Contenu & blog"
        subtitle="Éditez les articles, événements et pages du site."
      />

      <div className="space-y-6">
        <Panel
          title="Articles du blog"
          action={<Button icon="plus" size="sm">Nouvel article</Button>}
        >
          <ul className="divide-y divide-cream-200">
            {posts.map((p) => (
              <li key={p.slug} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                <Icon name="fileText" className="h-5 w-5 shrink-0 text-ink-soft" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-navy">{p.title}</p>
                  <p className="text-xs text-ink-soft">{p.category} · publié</p>
                </div>
                <Badge tone="gold">En ligne</Badge>
                <button className="cursor-pointer rounded-full border border-cream-300 px-3 py-1.5 text-xs font-semibold text-navy hover:bg-cream-100">
                  Éditer
                </button>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel
          title="Événements"
          action={<Button icon="plus" size="sm">Nouvel événement</Button>}
        >
          <ul className="divide-y divide-cream-200">
            {events.map((e) => (
              <li key={e.slug} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                <Icon name="calendar" className="h-5 w-5 shrink-0 text-ink-soft" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-navy">{e.title}</p>
                  <p className="text-xs text-ink-soft">{e.type}</p>
                </div>
                {e.registration ? (
                  <Badge tone="ocean">Inscriptions ouvertes</Badge>
                ) : (
                  <Badge tone="cream">Brouillon</Badge>
                )}
                <button className="cursor-pointer rounded-full border border-cream-300 px-3 py-1.5 text-xs font-semibold text-navy hover:bg-cream-100">
                  Éditer
                </button>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </>
  );
}
