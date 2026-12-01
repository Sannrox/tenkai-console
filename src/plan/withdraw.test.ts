import { describe, expect, it } from "vitest";
import { ApiError } from "../api/http";
import { needsApproval, withdrawn, withdrawUnsupported } from "./withdraw";

const required = { source: "required" } as const;

describe("withdrawn", () => {
  it("is a failed plan whose detail names the withdrawal, nothing else", () => {
    expect(withdrawn({ state: "failed", status_detail: "withdrawn by alice at t: x" })).toBe(true);
    expect(withdrawn({ state: "failed", status_detail: "step api failed" })).toBe(false);
    expect(withdrawn({ state: "computed", status_detail: "withdrawn by alice at t: x" })).toBe(
      false,
    );
  });
});

describe("needsApproval", () => {
  // Regression: the environment page read "needs approval" from the approval
  // source alone, so a withdrawn plan kept asking for a person.
  it("never holds for a withdrawn plan that still records a required approval", () => {
    expect(needsApproval({ state: "computed", approval: required })).toBe(true);
    expect(
      needsApproval({
        state: "failed",
        status_detail: "withdrawn by alice at t: mistake",
        approval: required,
      }),
    ).toBe(false);
  });
});

describe("withdrawUnsupported", () => {
  it("reads a missing route as unsupported, never a missing plan", () => {
    expect(withdrawUnsupported(new ApiError(405, "HTTP 405"))).toBe(true);
    expect(withdrawUnsupported(new ApiError(404, "HTTP 404"))).toBe(true);
    expect(withdrawUnsupported(new ApiError(404, "plan tenkai:plan:9 not found"))).toBe(false);
    expect(withdrawUnsupported(new TypeError("Failed to fetch"))).toBe(false);
  });
});
