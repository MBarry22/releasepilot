import type { Metadata } from "next";

export const SITE_DESCRIPTION =
  "A portfolio-grade release operations demo for scoring deployment risk, simulating rollbacks, tracking incidents, generating status updates, and building audit-ready release timelines.";

function metadataBase(): URL | undefined {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return undefined;
  try {
    return new URL(raw.startsWith("http") ? raw : `https://${raw}`);
  } catch {
    return undefined;
  }
}

export function buildRootMetadata(): Metadata {
  const base = metadataBase();
  return {
    metadataBase: base,
    title: {
      default: "ReleasePilot — Release & Incident Control Center",
      template: "%s · ReleasePilot",
    },
    description: SITE_DESCRIPTION,
    applicationName: "ReleasePilot",
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true },
    },
    openGraph: {
      type: "website",
      siteName: "ReleasePilot",
      title: "ReleasePilot — Release & Incident Control Center",
      description: SITE_DESCRIPTION,
      ...(base && { url: base }),
    },
    twitter: {
      card: "summary_large_image",
      title: "ReleasePilot — Release & Incident Control Center",
      description: SITE_DESCRIPTION,
    },
  };
}
