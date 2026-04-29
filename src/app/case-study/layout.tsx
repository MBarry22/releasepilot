import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Case study",
};

export default function CaseStudyLayout({ children }: { children: ReactNode }) {
  return children;
}
