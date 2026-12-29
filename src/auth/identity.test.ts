import { describe, expect, it, vi } from "vitest";
import {
  type AuthSession,
  fetchAuthSession,
  hostSession,
  mayManage,
  signInWithHost,
} from "./identity";
import type { Session } from "./session";

const answering = (status: number, body: unknown) =>
  vi.fn<typeof fetch>(async () => new Response(JSON.stringify(body), { status }));

const HOST_ME = {
  principal: "host:uid:1000",
  kind: "human",
  capabilities: ["read", "publish", "management"],
  user: "alice",
  groups: ["tenkai-viewer", "tenkai-operator"],
  source: "host",
};

describe("host identity sign-in", () => {
  it("signs in as the host account the server reports, sending no bearer", async () => {
    const fetcher = answering(200, HOST_ME);
    const signIn = vi.fn<(session: Session) => void>();
    expect(await signInWithHost(signIn, fetcher)).toBe(true);
    expect(signIn).toHaveBeenCalledWith(
      expect.objectContaining({ kind: "host", subject: "alice" }),
    );
    const init = fetcher.mock.calls[0]?.[1];
    expect(new Headers(init?.headers).has("authorization")).toBe(false);
  });

  it("stays signed out when the connection is not a host account", async () => {
    for (const fetcher of [
      // TCP without a credential, and a server that predates the route.
      answering(401, { error: "missing credential" }),
      answering(404, { error: "not found" }),
      // An OIDC or token principal is never taken for a host account.
      answering(200, { principal: "user-42", kind: "human", capabilities: ["read"] }),
    ]) {
      const signIn = vi.fn<(session: Session) => void>();
      expect(await signInWithHost(signIn, fetcher)).toBe(false);
      expect(signIn).not.toHaveBeenCalled();
    }
  });

  it("reports capabilities for a bearer session without host facts", async () => {
    const me = await fetchAuthSession(
      "token",
      answering(200, { principal: "management", kind: "management", capabilities: ["read"] }),
    );
    expect(me?.capabilities).toEqual(["read"]);
    expect(hostSession(me)).toBeNull();
  });
});

describe("the server's view of a session", () => {
  it("is null only when the server refuses it or has no such route", async () => {
    for (const status of [401, 403, 404, 405]) {
      expect(await fetchAuthSession("token", answering(status, { error: "no" }))).toBeNull();
    }
  });

  it("fails when the answer cannot be read, and signs no host account in", async () => {
    for (const fetcher of [
      answering(500, { error: "store unavailable" }),
      answering(200, { principal: "user-42", kind: "human" }),
      answering(200, { ...HOST_ME, capabilities: "management" }),
      vi.fn<typeof fetch>(async () => new Response("<html></html>")),
      vi.fn<typeof fetch>(async () => {
        throw new TypeError("Failed to fetch");
      }),
    ]) {
      const signIn = vi.fn<(session: Session) => void>();
      await expect(fetchAuthSession("token", fetcher)).rejects.toThrow();
      await expect(signInWithHost(signIn, fetcher)).rejects.toThrow();
      expect(signIn).not.toHaveBeenCalled();
    }
  });

  it("offers management on the grant, or when the server cannot say, never while unknown", () => {
    const me: AuthSession = { principal: "p", kind: "human", capabilities: ["read"] };
    expect(mayManage({ ...me, capabilities: ["management"] })).toBe(true);
    expect(mayManage(me)).toBe(false);
    // Refused, or a server without the route: its own refusal decides.
    expect(mayManage(null)).toBe(true);
    // Still loading, or an answer that could not be read.
    expect(mayManage(undefined)).toBe(false);
  });
});
