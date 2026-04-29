import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Postmortems",
};

export default function PostmortemsLayout({ children }: { children: ReactNode }) {
  return children;
}
