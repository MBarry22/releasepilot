import type { Metadata } from "next";
import type { ReactNode } from "react";
import { seedReleases } from "@/lib/releasepilot/seedData";

type Props = { children: ReactNode; params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const release = seedReleases.find((r) => r.id === id);
  if (!release) {
    return { title: "Release" };
  }
  const description =
    release.purpose.length > 155
      ? `${release.purpose.slice(0, 152)}…`
      : release.purpose;
  return {
    title: release.name,
    description,
  };
}

export default function ReleaseDetailLayout({ children }: { children: ReactNode }) {
  return children;
}
