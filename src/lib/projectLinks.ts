/**
 * Optional external URLs for portfolio / GitHub — only set in production env.
 * Internal routes (e.g. case study) use Next.js paths; no dead http links when unset.
 */

function trimUrl(s: string | undefined): string {
  if (!s?.trim()) return "";
  return s.replace(/\/+$/, "");
}

/** Server and client (NEXT_PUBLIC_*). */
export function getProjectLinks() {
  const siteUrl = trimUrl(process.env.NEXT_PUBLIC_SITE_URL);
  const githubUrl = trimUrl(process.env.NEXT_PUBLIC_GITHUB_REPO_URL);
  const portfolioUrl = trimUrl(process.env.NEXT_PUBLIC_PORTFOLIO_URL);

  return {
    /** Canonical site / “live demo” base when deployed */
    liveDemoUrl: siteUrl || undefined,
    githubUrl: githubUrl || undefined,
    portfolioUrl: portfolioUrl || undefined,
    /** In-app case study path — always valid */
    caseStudyPath: "/case-study" as const,
  };
}

export function hasExternalLink(url: string | undefined): url is string {
  return Boolean(url?.startsWith("http"));
}
