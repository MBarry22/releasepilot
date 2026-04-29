export function DemoNote({ className = "" }: { className?: string }) {
  return (
    <aside
      className={`rp-card border-cyan-500/20 bg-gradient-to-br from-cyan-500/[0.06] to-rp-surface-elevated p-5 text-sm text-rp-text-secondary ${className}`}
    >
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-cyan-200/90">
        Demo scope
      </p>
      <p className="mt-3 max-w-3xl leading-relaxed text-rp-text-secondary">
        This public demo uses synthetic release/incident data and a{" "}
        <strong className="font-semibold text-rp-text">
          deterministic deployment simulator
        </strong>
        . It does not deploy real infrastructure. The goal is to demonstrate
        release-control architecture, risk scoring, rollback workflow,
        auditability, and incident-response UX.
      </p>
    </aside>
  );
}
