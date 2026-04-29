import type { ReactNode } from "react";

/** Short helper line for release detail — not a wall of text. */
export function DetailHint({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <p className="text-[13px] leading-relaxed text-rp-text-secondary">
      <span className="font-semibold text-rp-text">{label}: </span>
      {children}
    </p>
  );
}
