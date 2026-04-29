import Link from "next/link";
import { getProjectLinks, hasExternalLink } from "@/lib/projectLinks";

const nav = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/releases", label: "Releases" },
  { href: "/incidents", label: "Incidents" },
  { href: "/postmortems", label: "Postmortems" },
  { href: "/case-study", label: "Case Study" },
  { href: "/runbook", label: "Runbook" },
];

export function SiteHeader() {
  const { githubUrl, portfolioUrl } = getProjectLinks();
  const showExternal = hasExternalLink(githubUrl) || hasExternalLink(portfolioUrl);

  return (
    <header className="sticky top-0 z-50 border-b border-rp-border bg-rp-bg/90 backdrop-blur-md">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-500/25 to-transparent" />
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 sm:gap-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/"
            className="group flex min-w-0 items-baseline gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-rp-bg"
          >
            <span className="shrink-0 rounded bg-cyan-500/10 px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-cyan-300/90">
              RP
            </span>
            <span className="text-lg font-semibold tracking-tight text-rp-text">
              ReleasePilot
            </span>
            <span className="hidden text-xs font-medium text-rp-muted group-hover:text-rp-text-secondary sm:inline">
              Release &amp; incident control
            </span>
          </Link>
          <nav
            className="flex flex-wrap gap-x-1 gap-y-2 text-sm font-medium"
            aria-label="Primary"
          >
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2 text-rp-text-secondary transition hover:bg-rp-surface-elevated hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-rp-bg"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        {showExternal && (
          <div className="flex flex-wrap justify-end gap-4 border-t border-rp-border-muted pt-3 text-[11px]">
            {hasExternalLink(githubUrl) && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-rp-muted transition hover:text-cyan-300"
              >
                GitHub
              </a>
            )}
            {hasExternalLink(portfolioUrl) && (
              <a
                href={portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-rp-muted transition hover:text-cyan-300"
              >
                Portfolio
              </a>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
