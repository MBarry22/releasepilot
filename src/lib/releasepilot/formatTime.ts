/** Deterministic UTC string for SSR + client (avoids locale/timezone hydration mismatches). */
export function formatUtcForDisplay(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return `${d.toISOString().replace("T", " ").slice(0, 19)} UTC`;
}
