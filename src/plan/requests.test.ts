import { describe, expect, it } from "vitest";
import {
  adoptBody,
  applyBody,
  cancelApplyBody,
  expectedGeneration,
  holdBody,
  parseEvidence,
  planBody,
  releaseChannelHoldBody,
  releaseHoldBody,
  retryFailedTargetBody,
  rollbackBody,
  signCommand,
  startBody,
  stopBody,
  subscribeBody,
} from "./requests";

const envelope = (environment: string) =>
  JSON.stringify({
    schema: "tenkai.plan-approval.v1",
    key_id: "ops-1",
    signature: "c2ln",
    statement: {
      environment,
      expires_at: 2,
      issued_at: 1,
      plan_digest: "sha256:abc",
      policy_digest: "sha256:def",
      policy_evidence_id: "ev-1",
      policy_provider: "tenkai",
      purpose: "apply",
      skip_gates: false,
    },
  });
const roots = JSON.stringify({
  version: 1,
  signers: [{ identity: "ops", key_id: "ops-1", public_key: "k" }],
});

describe("lifecycle requests", () => {
  it("uses the reported generation, held or free, and 0 when none is reported", () => {
    expect(expectedGeneration({ held: true, generation: 41 })).toBe(41);
    expect(expectedGeneration({ held: false, generation: 40 })).toBe(40);
    expect(expectedGeneration({ held: false, generation: null })).toBe(0);
    expect(expectedGeneration({ held: false })).toBe(0);
  });

  it("builds versioned bodies without development bypasses", () => {
    expect(planBody("prod-eu", 0)).toEqual({
      version: 1,
      operation: "plan",
      environment: "prod-eu",
      expected_generation: 0,
    });
    expect(planBody("prod-eu", 0, "  lower libfoo exposure ")).toEqual({
      version: 1,
      operation: "plan",
      environment: "prod-eu",
      expected_generation: 0,
      recalled_upgrade_reason: "lower libfoo exposure",
    });
    expect(planBody("prod-eu", 0, " ")).not.toHaveProperty("recalled_upgrade_reason");
    expect(subscribeBody("prod-eu", 41, "api", "stable")).toEqual({
      version: 1,
      operation: "subscribe",
      environment: "prod-eu",
      expected_generation: 41,
      spec: "api=stable",
    });
    expect(adoptBody("prod-eu", 41, "api@1.0.0")).toEqual({
      version: 1,
      operation: "adopt",
      environment: "prod-eu",
      expected_generation: 41,
      release: "api@1.0.0",
    });
    const evidence = parseEvidence("prod-eu", envelope("prod-eu"), roots);
    if (typeof evidence === "string") {
      throw new Error(evidence);
    }
    const body = applyBody("prod-eu", 3, evidence);
    expect(body).toMatchObject({ operation: "apply", expected_generation: 3 });
    expect(body).not.toHaveProperty("skip_gates");
    expect(body).not.toHaveProperty("emergency_reason");
    expect(body).not.toHaveProperty("no_hold_reason");
    expect(applyBody("prod-eu", 3, evidence, "planned outage")).toMatchObject({
      no_hold_reason: "planned outage",
    });
    expect(holdBody("prod-eu", 41, "freeze")).toEqual({
      version: 1,
      operation: "hold",
      environment: "prod-eu",
      expected_generation: 41,
      reason: "freeze",
    });
    expect(releaseHoldBody("prod-eu", 41)).toEqual({
      version: 1,
      operation: "release",
      environment: "prod-eu",
      expected_generation: 41,
    });
    expect(cancelApplyBody("prod-eu", 7, "  bad canary ")).toEqual({
      version: 1,
      operation: "cancel",
      environment: "prod-eu",
      expected_generation: 7,
      reason: "bad canary",
    });
    // The server refuses an empty reason; a blank one is omitted so it defaults.
    expect(cancelApplyBody("prod-eu", 7, " ")).not.toHaveProperty("reason");
    expect(releaseChannelHoldBody()).toEqual({ version: 1, operation: "channel_release" });
    expect(retryFailedTargetBody("prod-eu", 41, "api", "retry after probe")).toEqual({
      version: 1,
      operation: "retry",
      environment: "prod-eu",
      expected_generation: 41,
      product: "api",
      reason: "retry after probe",
    });
    expect(rollbackBody("prod-eu", 41, "tenkai", "bad canary on 0.6.1")).toEqual({
      version: 1,
      operation: "rollback",
      environment: "prod-eu",
      expected_generation: 41,
      product: "tenkai",
      recovery_reason: "bad canary on 0.6.1",
    });
    expect(stopBody("prod-eu", 41, "api", "drain for maintenance")).toEqual({
      version: 1,
      operation: "stop",
      environment: "prod-eu",
      expected_generation: 41,
      product: "api",
      reason: "drain for maintenance",
    });
    expect(startBody("prod-eu", 41, "api")).toEqual({
      version: 1,
      operation: "start",
      environment: "prod-eu",
      expected_generation: 41,
      product: "api",
    });
    expect(startBody("prod-eu", 41, "api")).not.toHaveProperty("reason");
  });

  it("refuses malformed or misdirected approval evidence before sending", () => {
    expect(parseEvidence("prod-eu", "{", roots)).toMatch(/^The approval must be the JSON file/);
    expect(parseEvidence("prod-eu", envelope("prod-eu"), "= nope")).toMatch(/^Trust roots must be/);
    expect(parseEvidence("prod-eu", envelope("prod-us"), roots)).toBe(
      "This approval is for prod-us, not prod-eu.",
    );
    expect(parseEvidence("prod-eu", JSON.stringify({ schema: "x" }), roots)).toMatch(
      /^Approval envelope:/,
    );
    expect(parseEvidence("prod-eu", envelope("prod-eu"), JSON.stringify({ version: 1 }))).toMatch(
      /^Trust roots:/,
    );
  });

  it("accepts the TOML trust roots tenkaictl writes", () => {
    const toml =
      'version = 1\n\n[[signers]]\nkey_id = "ops-1"\nidentity = "ops"\npublic_key = "k"\n';
    const evidence = parseEvidence("prod-eu", envelope("prod-eu"), toml);
    expect(evidence).toMatchObject({ trust_roots: { version: 1, signers: [{ key_id: "ops-1" }] } });
  });

  it("shows the signing command with a placeholder until the digest is known", () => {
    expect(signCommand("prod-eu", undefined)).toContain(
      "--plan-digest <plan digest> --env prod-eu",
    );
    expect(signCommand("prod-eu", "sha256:abc")).toContain("--plan-digest sha256:abc");
  });
});
