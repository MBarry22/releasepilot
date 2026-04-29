import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Runbook",
};

export default function RunbookLayout({ children }: { children: ReactNode }) {
  return children;
}
