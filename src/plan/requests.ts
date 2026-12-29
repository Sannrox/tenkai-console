import { type } from "arktype";
import { parse as parseToml } from "smol-toml";
import type {
  AdoptRequest,
  ApplyRequest,
  ApproveRequest,
  ChannelHoldRequest,
  DeliveryFailureThresholdRequest,
  DeliveryHoldRequest,
  EnvironmentLeaseInspect,
  PlanRequest,
  RetryFailedTargetRequest,
  RollbackRequest,
  StartRequest,
  StopRequest,
  SubscribeRequest,
} from "../api/tenkai.gen";

/**
 * Management lifecycle request bodies (tenkai.management-lifecycle.v1).
 * The console never signs: approvals arrive as envelopes produced by
 * `tenkaictl dev sign-approval` and are only checked for shape here; the
 * server verifies signatures, digests, scope, and expiry.
 */

const VERSION = 1;

/** Generation the server expects: the one it reports, which outlives the lease, or 0 when it reports none. */
export const expectedGeneration = (
  lease: Pick<EnvironmentLeaseInspect, "held" | "generation">,
): number => lease.generation ?? 0;

/** `recalledUpgradeReason` is the #1068 admission; omit it when empty. */
export const planBody = (
  environment: string,
  generation: number,
  recalledUpgradeReason?: string,
): PlanRequest => {
  const reason = recalledUpgradeReason?.trim() ?? "";
  return {
    version: VERSION,
    operation: "plan",
    environment,
    expected_generation: generation,
    ...(reason === "" ? {} : { recalled_upgrade_reason: reason }),
  };
};

/** Same spec as `tenkaictl adopt <env> <product@version>`. */
export const adoptBody = (
  environment: string,
  generation: number,
  release: string,
): AdoptRequest => ({
  version: VERSION,
  operation: "adopt",
  environment,
  expected_generation: generation,
  release,
});

/** Same spec as `tenkaictl env subscribe <env> <product>=<channel>`. */
export const subscribeBody = (
  environment: string,
  generation: number,
  product: string,
  channel: string,
): SubscribeRequest => ({
  version: VERSION,
  operation: "subscribe",
  environment,
  expected_generation: generation,
  spec: `${product}=${channel}`,
});

export const rollbackBody = (
  environment: string,
  generation: number,
  product: string,
  reason: string,
): RollbackRequest => ({
  version: VERSION,
  operation: "rollback",
  environment,
  product,
  expected_generation: generation,
  recovery_reason: reason,
});

/** Plan a stop of a deployed instance, keeping its subscription. */
export const stopBody = (
  environment: string,
  generation: number,
  product: string,
  reason: string,
): StopRequest => ({
  version: VERSION,
  operation: "stop",
  environment,
  expected_generation: generation,
  product,
  reason,
});

/** Plan a start of a stopped instance onto its recorded release. */
export const startBody = (
  environment: string,
  generation: number,
  product: string,
): StartRequest => ({
  version: VERSION,
  operation: "start",
  environment,
  expected_generation: generation,
  product,
});

/** `selector` records the selector the hold is placed by; the server refuses it unless the environment matches. */
export const holdBody = (
  environment: string,
  generation: number,
  reason: string,
  selector?: string,
): DeliveryHoldRequest => ({
  version: VERSION,
  operation: "hold",
  environment,
  expected_generation: generation,
  reason,
  ...(selector === undefined ? {} : { selector }),
});

/** `POST /v1/environments/{environment}/apply/cancel`; a blank reason lets the server default it. */
export const cancelApplyBody = (
  environment: string,
  generation: number,
  reason: string,
): DeliveryHoldRequest => {
  const trimmed = reason.trim();
  return {
    version: VERSION,
    operation: "cancel",
    environment,
    expected_generation: generation,
    ...(trimmed === "" ? {} : { reason: trimmed }),
  };
};

export const releaseHoldBody = (environment: string, generation: number): DeliveryHoldRequest => ({
  version: VERSION,
  operation: "release",
  environment,
  expected_generation: generation,
});

/** Same as `tenkaictl env hold <env> threshold --count N --window <duration>`. */
export const thresholdBody = (
  environment: string,
  generation: number,
  count: number,
  window: string,
): DeliveryFailureThresholdRequest => ({
  version: VERSION,
  operation: "hold_threshold",
  environment,
  expected_generation: generation,
  count,
  window,
});

export const clearThresholdBody = (
  environment: string,
  generation: number,
): DeliveryFailureThresholdRequest => ({
  version: VERSION,
  operation: "hold_threshold_clear",
  environment,
  expected_generation: generation,
});

export const releaseChannelHoldBody = (): ChannelHoldRequest => ({
  version: VERSION,
  operation: "channel_release",
});

export const retryFailedTargetBody = (
  environment: string,
  generation: number,
  product: string,
  reason: string,
): RetryFailedTargetRequest => ({
  version: VERSION,
  operation: "retry",
  environment,
  expected_generation: generation,
  product,
  reason,
});

const Envelope = type({
  schema: "string",
  key_id: "string",
  signature: "string",
  statement: {
    environment: "string",
    expires_at: "number",
    issued_at: "number",
    plan_digest: "string",
    policy_digest: "string",
    policy_evidence_id: "string",
    policy_provider: "string",
    purpose: "string",
    skip_gates: "boolean",
  },
});

export const TrustRoots = type({
  version: "number",
  signers: type({ identity: "string", key_id: "string", public_key: "string" }).array(),
});

export type Evidence = Pick<ApproveRequest, "approval" | "trust_roots">;

/** `dev sign-approval` writes trust roots as TOML; JSON is accepted too. */
export const parseRoots = (text: string): unknown => {
  try {
    return JSON.parse(text);
  } catch {
    return parseToml(text);
  }
};

/** Parse pasted approval evidence; refuses envelopes for another environment. */
export const parseEvidence = (
  environment: string,
  envelopeText: string,
  trustRootsText: string,
): Evidence | string => {
  let envelope: unknown;
  let roots: unknown;
  try {
    envelope = JSON.parse(envelopeText);
  } catch {
    return "The approval must be the JSON file from tenkaictl dev sign-approval.";
  }
  try {
    roots = parseRoots(trustRootsText);
  } catch {
    return "Trust roots must be the TOML (or JSON) file from tenkaictl dev sign-approval.";
  }
  const approval = Envelope(envelope);
  if (approval instanceof type.errors) {
    return `Approval envelope: ${approval.summary}`;
  }
  const trust = TrustRoots(roots);
  if (trust instanceof type.errors) {
    return `Trust roots: ${trust.summary}`;
  }
  if (approval.statement.environment !== environment) {
    return `This approval is for ${approval.statement.environment}, not ${environment}.`;
  }
  return { approval, trust_roots: trust };
};

export const approveBody = (
  environment: string,
  generation: number,
  evidence: Evidence,
): ApproveRequest => ({
  version: VERSION,
  operation: "approve",
  environment,
  expected_generation: generation,
  ...evidence,
});

/** `noHoldReason` skips the hold a rollback-only plan sets; the server refuses it on other plans. */
export const applyBody = (
  environment: string,
  generation: number,
  evidence: Evidence,
  noHoldReason?: string,
): ApplyRequest => ({
  version: VERSION,
  operation: "apply",
  environment,
  expected_generation: generation,
  ...evidence,
  ...(noHoldReason === undefined ? {} : { no_hold_reason: noHoldReason }),
});

/** The approver's command; the digest is a placeholder until it is known. */
export const signCommand = (environment: string, digest: string | undefined): string =>
  `tenkaictl dev sign-approval --plan-digest ${digest ?? "<plan digest>"} --env ${environment} --approval approval.json --trust-roots approval-trust.toml`;
