import { ApiError } from "../api/http";
import type { EnvironmentPlanSummary, WithdrawRequest } from "../api/tenkai.gen";

/**
 * Plan withdrawal (Tenkai #1606): `POST /v1/plans/{plan_id}/withdraw` fails a
 * plan that has not started. The wire plan keeps its format: a withdrawn plan
 * is `failed` with the status detail `withdrawn by <actor> at <time>: <reason>`.
 */

type Plan = Pick<EnvironmentPlanSummary, "state" | "status_detail" | "approval">;

/** Whether someone withdrew `plan`; its status detail then names who, when, and why. */
export const withdrawn = (plan: Plan | null | undefined): boolean =>
  plan?.state === "failed" && (plan.status_detail ?? "").startsWith("withdrawn by ");

/** A plan that has not started: the only kind Tenkai withdraws or approves. */
export const queued = (plan: Plan | null | undefined): boolean =>
  plan?.state === "computed" || plan?.state === "blocked";

/** A queued plan that waits on a person. A withdrawn or finished plan never does. */
export const needsApproval = (plan: Plan | null | undefined): boolean =>
  queued(plan) && (plan?.approval?.source === "required" || plan?.state === "blocked");

export const withdrawBody = (environment: string, reason: string): WithdrawRequest => ({
  version: 1,
  operation: "withdraw",
  environment,
  reason: reason.trim(),
});

/** 405, or a bare 404 for the route itself: a server older than the operation. */
export const withdrawUnsupported = (error: unknown): boolean =>
  error instanceof ApiError &&
  (error.status === 405 || (error.status === 404 && /^(HTTP 404|not found)$/.test(error.message)));
