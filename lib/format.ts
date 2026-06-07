/** Formatage des dates en français. */
export function formatDate(
  iso: string,
  opts: Intl.DateTimeFormatOptions = {
    day: "numeric",
    month: "long",
    year: "numeric",
  },
): string {
  return new Date(iso).toLocaleDateString("fr-FR", opts);
}
