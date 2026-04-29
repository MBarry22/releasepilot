"use client";

import { PostmortemCard } from "@/components/releasepilot/PostmortemCard";
import { DemoNote } from "@/components/releasepilot/DemoNote";
import { useReleasePilot } from "@/components/releasepilot/ReleasePilotProvider";

export default function PostmortemsPage() {
  const { postmortems } = useReleasePilot();

  return (
    <div className="space-y-10 md:space-y-12">
      <header className="border-b border-rp-border pb-8">
        <p className="rp-section-label">Learning</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-rp-text md:text-4xl">
          Postmortems
        </h1>
        <p className="mt-3 max-w-2xl text-rp-text-secondary">
          Structured reviews: impact, root cause, timeline, and owned action
          items — generated from the same domain model as incidents and
          releases.
        </p>
      </header>

      <DemoNote />

      <div className="space-y-8">
        {postmortems.map((pm) => (
          <PostmortemCard key={pm.id} pm={pm} />
        ))}
      </div>
    </div>
  );
}
