import { useState } from "react";
import { create } from "zustand";
import { type EnvironmentPlanSummary, ManagementLifecycleResult } from "../api/tenkai.gen";
import { useManagementCall } from "../management/use-management";
import { queued, withdrawBody, withdrawUnsupported } from "../plan/withdraw";
import { type ActionItem, ConfirmButton, Notice } from "../ui/kit";
import { ActionPanel } from "./environment-object";
import { shortPlanId } from "./objects";

const field =
  "min-w-48 flex-1 rounded-md border border-field bg-white/4 px-2.5 py-1.5 text-xs text-fg placeholder:text-muted";
const UNSUPPORTED = "This server cannot withdraw plans.";

/**
 * Tenkai serves no operation listing, so a 405 (or bare 404) on the withdraw
 * route is the only way to learn the server predates it. The action then stays
 * hidden until a reload, which also picks up an upgraded server.
 */
const useSupport = create<{ unsupported: boolean; mark: () => void }>()((set) => ({
  unsupported: false,
  mark: () => set({ unsupported: true }),
}));

/**
 * Withdraw plan for one environment's latest plan: the Actions item and the
 * reason panel it opens. Offered while the plan has not started, the
 * credential may manage the environment, and the server has the route. One
 * confirmed click sends one request; a lost answer reads as unknown.
 */
export const usePlanWithdraw = (
  token: string,
  environment: string,
  plan: EnvironmentPlanSummary | null | undefined,
) => {
  const call = useManagementCall(
    ManagementLifecycleResult,
    token,
    `environment:${environment}`,
    "management",
    (result: ManagementLifecycleResult) => result.message,
  );
  const unsupported = useSupport((state) => state.unsupported);
  const mark = useSupport((state) => state.mark);
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("");
  const offered = queued(plan) && call.allowed && !unsupported;
  const item: ActionItem | undefined = offered
    ? { label: "Withdraw plan", onClick: () => setOpen(true) }
    : undefined;
  const outcome =
    call.error && withdrawUnsupported(call.error)
      ? { tone: "bad" as const, text: UNSUPPORTED }
      : call.outcome;
  const panel =
    open && plan && (offered || outcome) ? (
      <ActionPanel>
        {offered && (
          <>
            <input
              aria-label="Withdrawal reason"
              placeholder="Reason to withdraw"
              value={reason}
              onChange={(event) => setReason(event.target.value)}
              className={field}
            />
            <ConfirmButton
              label="Withdraw plan"
              confirm={`Withdraw plan ${shortPlanId(plan.id)} on ${environment}`}
              disabled={!reason.trim() || call.isPending}
              onConfirm={() =>
                call.mutate(
                  {
                    path: `v1/plans/${encodeURIComponent(plan.id)}/withdraw`,
                    body: withdrawBody(environment, reason),
                  },
                  {
                    onError: (error) => {
                      if (withdrawUnsupported(error)) {
                        mark();
                      }
                    },
                  },
                )
              }
            />
          </>
        )}
        {outcome && <Notice tone={outcome.tone}>{outcome.text}</Notice>}
      </ActionPanel>
    ) : null;
  return { item, panel, unknown: outcome?.tone === "unknown" };
};
