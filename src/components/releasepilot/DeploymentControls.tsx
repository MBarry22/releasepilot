"use client";

import { canQueueDeployment } from "@/lib/releasepilot/deploymentEngine";
import { HERO_RELEASE_ID } from "@/lib/releasepilot/seedData";
import type { DeploymentAction } from "@/lib/releasepilot/deploymentEngine";
import type { DeploymentRun, Release } from "@/lib/releasepilot/types";

const btnBase = "w-full min-[480px]:w-auto touch-manipulation";

function Btn({
  children,
  onClick,
  disabled,
  variant = "primary",
  title,
}: {
  children: React.ReactNode;
  onClick: () => void;
  disabled?: boolean;
  variant?: "primary" | "danger" | "secondary" | "warning" | "ghost";
  title?: string;
}) {
  const styles = {
    primary: "rp-btn-primary",
    danger: "rp-btn-danger",
    secondary: "rp-btn-secondary",
    warning: "rp-btn-warning",
    ghost: "rp-btn-ghost",
  };
  return (
    <button
      type="button"
      disabled={disabled}
      title={title}
      onClick={onClick}
      className={`${styles[variant]} ${btnBase}`}
    >
      {children}
    </button>
  );
}

export function DeploymentControls({
  release,
  run,
  onAction,
  onRunHeroDemo,
}: {
  release: Release;
  run: DeploymentRun;
  onAction: (a: DeploymentAction) => void;
  onRunHeroDemo?: () => void;
}) {
  const gate = canQueueDeployment(release);
  const isHero = release.id === HERO_RELEASE_ID;

  return (
    <div className="space-y-5">
      {!gate.ok && run.state === "idle" && (
        <div
          className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-100"
          role="status"
        >
          <span className="font-semibold text-amber-50">Cannot queue yet. </span>
          {gate.reason}
        </div>
      )}

      {run.state === "rollback_recommended" && (
        <div
          className="rounded-lg border border-orange-500/30 bg-orange-500/10 px-4 py-3 text-[13px] leading-relaxed text-orange-100/95"
          role="note"
        >
          <span className="font-semibold text-orange-50">Rollback recommended — </span>
          Verification crossed thresholds in the simulator. Use{" "}
          <strong className="text-rp-text">Start rollback</strong>, then{" "}
          <strong className="text-rp-text">Complete rollback</strong>. No real
          infrastructure is affected.
        </div>
      )}

      <div className="flex flex-col gap-2 min-[480px]:flex-row min-[480px]:flex-wrap">
        {run.state === "idle" && (
          <Btn
            onClick={() => onAction("queue")}
            disabled={!gate.ok}
            variant="primary"
            title={!gate.ok ? gate.reason : "Add release to deploy queue"}
          >
            Queue release
          </Btn>
        )}

        {run.state === "queued" && (
          <Btn
            onClick={() => onAction("start_preflight")}
            variant="primary"
            title="Run gates before deploy"
          >
            Run preflight
          </Btn>
        )}

        {run.state === "preflight" && (
          <Btn
            onClick={() => onAction("preflight_pass")}
            variant="primary"
            title="Mark preflight checks complete"
          >
            Complete preflight
          </Btn>
        )}

        {(run.state === "deploying" || run.state === "verifying") && (
          <>
            <Btn
              variant="secondary"
              onClick={() => onAction("start_deploy")}
              disabled={run.state !== "deploying"}
              title={
                run.state !== "deploying"
                  ? "Only when state is deploying"
                  : "Acknowledge pipeline started"
              }
            >
              Activate pipeline
            </Btn>
            <Btn
              onClick={() => onAction("advance_step")}
              variant="primary"
              title="Complete current step and move forward"
            >
              Next deployment step
            </Btn>
          </>
        )}

        {run.state === "monitoring" && isHero && (
          <>
            <Btn
              variant="warning"
              onClick={() => onAction("detect_error_spike")}
              title="Demo: simulate 5xx spike during monitoring"
            >
              Simulate error spike (demo)
            </Btn>
            <Btn
              variant="ghost"
              onClick={() => onAction("complete_success")}
              disabled
              title="Use rollback path for the hero story — pick a non-hero release to practice a clean completion."
            >
              Mark healthy (disabled for hero)
            </Btn>
          </>
        )}

        {run.state === "monitoring" && !isHero && (
          <Btn
            onClick={() => onAction("complete_success")}
            variant="primary"
            title="No issues observed — close successful deploy"
          >
            Complete deployment (healthy)
          </Btn>
        )}

        {run.state === "warning" && (
          <Btn
            variant="warning"
            onClick={() => onAction("recommend_rollback")}
            title="Create incident record and recommend rollback"
          >
            Record incident &amp; recommend rollback
          </Btn>
        )}

        {run.state === "rollback_recommended" && (
          <Btn
            variant="danger"
            onClick={() => onAction("start_rollback")}
            title="Begin reverting to last stable revision (simulated)"
          >
            Start rollback
          </Btn>
        )}

        {run.state === "rolling_back" && (
          <Btn
            variant="danger"
            onClick={() => onAction("complete_rollback")}
            title="Finish revert and restore stable revision (simulated)"
          >
            Complete rollback
          </Btn>
        )}

        {["queued", "preflight", "deploying", "verifying", "monitoring"].includes(
          run.state,
        ) && (
          <Btn
            variant="ghost"
            onClick={() => onAction("cancel")}
            title="Stop this simulation run"
          >
            Cancel run
          </Btn>
        )}
      </div>

      {isHero && onRunHeroDemo && (
        <div className="rounded-xl border border-indigo-500/25 bg-gradient-to-br from-indigo-500/[0.08] to-rp-surface-elevated p-5 ring-1 ring-indigo-500/10">
          <p className="text-sm font-semibold text-indigo-200">
            Portfolio hero — ASTRYX Asset Assignment Fix
          </p>
          <p className="mt-2 text-sm leading-relaxed text-rp-text-secondary">
            One click runs the scripted path through{" "}
            <strong className="text-rp-text">rollback recommended</strong>. Then
            use <strong className="text-rp-text">Start rollback</strong> →{" "}
            <strong className="text-rp-text">Complete rollback</strong> on this
            page, then generate status updates and postmortem below.
          </p>
          <div className="mt-4">
            <button
              type="button"
              onClick={onRunHeroDemo}
              className={`rp-btn-accent ${btnBase}`}
            >
              Run hero demo sequence
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
