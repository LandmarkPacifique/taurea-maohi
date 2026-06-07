import Icon from "./Icon";

type Conversation = { name: string; last: string; time: string; active?: boolean; unread?: number };
type Message = { from: "me" | "them"; text: string; time: string };

/** Vue messagerie réutilisable (mentoré ↔ mentor / équipe). */
export default function Messagerie({
  conversations,
  thread,
  peer,
}: {
  conversations: Conversation[];
  thread: Message[];
  peer: string;
}) {
  return (
    <div className="grid h-[32rem] overflow-hidden rounded-2xl border border-cream-300 bg-white md:grid-cols-[280px_1fr]">
      {/* Liste */}
      <div className="border-b border-cream-300 md:border-b-0 md:border-r">
        <div className="border-b border-cream-300 p-3">
          <div className="flex items-center gap-2 rounded-full bg-cream-100 px-3 py-2">
            <Icon name="search" className="h-4 w-4 text-ink-soft" />
            <input
              placeholder="Rechercher…"
              className="w-full bg-transparent text-sm outline-none"
            />
          </div>
        </div>
        <ul className="divide-y divide-cream-200 overflow-y-auto">
          {conversations.map((c) => (
            <li key={c.name}>
              <button
                className={`flex w-full cursor-pointer items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-cream-50 ${
                  c.active ? "bg-cream-100" : ""
                }`}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy text-sm font-semibold text-gold">
                  {c.name.split(" ").map((n) => n[0]).join("")}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between">
                    <span className="truncate text-sm font-semibold text-navy">{c.name}</span>
                    <span className="text-xs text-ink-soft">{c.time}</span>
                  </span>
                  <span className="truncate text-xs text-ink-soft">{c.last}</span>
                </span>
                {c.unread ? (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gold text-xs font-bold text-navy-800">
                    {c.unread}
                  </span>
                ) : null}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Fil */}
      <div className="flex flex-col">
        <div className="flex items-center gap-3 border-b border-cream-300 px-5 py-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy text-sm font-semibold text-gold">
            {peer.split(" ").map((n) => n[0]).join("")}
          </span>
          <span className="font-semibold text-navy">{peer}</span>
        </div>
        <div className="flex-1 space-y-3 overflow-y-auto bg-cream-50 p-5">
          {thread.map((m, i) => (
            <div
              key={i}
              className={`flex ${m.from === "me" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[75%] rounded-2xl px-4 py-2 text-sm ${
                  m.from === "me"
                    ? "bg-navy text-cream"
                    : "border border-cream-300 bg-white text-ink"
                }`}
              >
                <p>{m.text}</p>
                <p
                  className={`mt-1 text-[0.65rem] ${
                    m.from === "me" ? "text-cream-200" : "text-ink-soft"
                  }`}
                >
                  {m.time}
                </p>
              </div>
            </div>
          ))}
        </div>
        <form className="flex items-center gap-2 border-t border-cream-300 p-3">
          <input
            placeholder="Écrire un message…"
            className="flex-1 rounded-full border border-cream-300 px-4 py-2 text-sm outline-none focus:border-gold"
          />
          <button
            type="submit"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-gold text-navy-800 hover:bg-gold-300"
            aria-label="Envoyer"
          >
            <Icon name="arrowRight" className="h-5 w-5" />
          </button>
        </form>
      </div>
    </div>
  );
}
