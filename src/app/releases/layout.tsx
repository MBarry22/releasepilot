import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Releases",
};

export default function ReleasesLayout({ children }: { children: ReactNode }) {
  return children;
}
