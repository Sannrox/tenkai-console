// Sign-in modes against a mocked API (#108): host account over SSH, token, and
// OIDC. Run with `pnpm build && pnpm e2e`.
import { type Page, expect, test } from "@playwright/test";
import type { FleetStatusReport, OidcClientDiscovery } from "../src/api/tenkai.gen";
import { dropConnection, fulfill } from "./contract";
import {
  type MockBackend,
  type Reply,
  type Routes,
  expectDesignRules,
  serveConsole,
  unreadable,
} from "./mock-backend";

const FLEET: FleetStatusReport = {
  environments: [
    {
      id: "env:staging",
      name: "staging",
      description: "fixture",
      subscription_count: 1,
      products_current: 1,
      products_behind: 0,
      products_missing: 0,
      unhealthy: false,
      health_summary: "ok",
      lease_held: false,
      posture: "current",
    },
  ],
  environment_count: 1,
  environments_current: 1,
  environments_behind: 0,
  environments_unhealthy: 0,
  environments_empty: 0,
};

const OIDC: OidcClientDiscovery = {
  issuer: "https://idp.example.test/realms/ops",
  audience: "tenkai",
  client_id: "tenkai-console",
  scopes: ["openid", "groups"],
  display_name: "Northwind",
};

/** What `GET /v1/auth/me` reports over a forwarded socket (Tenkai ADR 0047). */
const HOST_ME = {
  principal: "host:uid:1000",
  kind: "human",
  capabilities: ["read", "publish", "management"],
  user: "alice",
  groups: ["tenkai-viewer", "tenkai-operator"],
  source: "host",
};

const TOKEN_ME = { principal: "management", kind: "management", capabilities: ["read"] };

const ok = (body: unknown): Reply => ({ status: 200, body });
const missing: Reply = { status: 401, body: { error: "missing credential" } };

/**
 * A server where `host` decides whether a request without a bearer is a host
 * account (the SSH forward) and `oidc` whether organisation sign-in exists.
 */
const server =
  ({ host, oidc }: { host: boolean; oidc: boolean }): Routes =>
  (path, request) => {
    const bearer = request.headers.authorization;
    if (path === "/v1/auth/oidc") {
      return oidc ? ok(OIDC) : { status: 404, body: { error: "no oidc client" } };
    }
    if (!bearer && !host && path !== "/healthz") {
      return missing;
    }
    if (path === "/v1/auth/me") {
      return ok(bearer ? TOKEN_ME : HOST_ME);
    }
    if (path === "/v1/fleet/status") {
      return ok(FLEET);
    }
    if (path === "/v1/environments" || path === "/v1/channels") {
      return ok(path === "/v1/channels" ? { items: [] } : []);
    }
    return undefined;
  };

const signInWithToken = async (page: Page, url: string) => {
  await page.goto(url);
  await page.getByLabel("Platform token").fill("fixture-token");
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Environments", level: 1 })).toBeVisible();
};

const openAccess = async (page: Page) => {
  await page.getByRole("link", { name: "Platform" }).click();
  await page
    .getByRole("navigation", { name: "Platform" })
    .getByRole("link", { name: "Access" })
    .click();
};

// Signed-in screens in this file run at the default desktop width.
test.describe("signed in", () => {
  let app: MockBackend;
  test.afterEach(async () => {
    await app.close();
  });

  test("a host account over SSH is signed in with its groups and grants", async ({ page }) => {
    app = await serveConsole(server({ host: true, oidc: false }));
    await page.goto(app.url);
    await expect(page.getByRole("heading", { name: "Environments" })).toBeVisible();
    await expectDesignRules(page);

    await page.getByRole("button", { name: /alice/ }).click();
    await expect(page.getByText("host account over SSH")).toBeVisible();
    await expect(page.getByText("Close the SSH tunnel to sign out.")).toBeVisible();
    await expect(page.getByRole("button", { name: "Sign out" })).toHaveCount(0);

    await openAccess(page);
    const access = page.locator("dl");
    await expect(access).toContainText("alice");
    await expect(access).toContainText("tenkai-viewer, tenkai-operator");
    await expect(access).toContainText("read, publish, management");
    await expectDesignRules(page);
    // The browser holds no credential: the forwarded socket is the sign-in.
    expect(app.sent.filter((sent) => sent.authorization !== undefined)).toEqual([]);
  });

  test("a token session shows its grants and no groups", async ({ page }) => {
    app = await serveConsole(server({ host: false, oidc: false }));
    await signInWithToken(page, app.url);
    await openAccess(page);
    const access = page.locator("dl");
    await expect(access).toContainText("bearer token");
    await expect(access).toContainText(/grants\s*read$/);
    await expect(access).not.toContainText("groups");
    await expectDesignRules(page);
  });

  for (const [name, answer] of unreadable(
    { kind: "human" },
    { ...TOKEN_ME, capabilities: "read" },
  )) {
    test(`grants answered with ${name} read as unreadable, not as the usual grants`, async ({
      page,
    }) => {
      app = await serveConsole(server({ host: false, oidc: false }));
      await page.route("**/v1/auth/me", answer);
      await signInWithToken(page, app.url);
      await openAccess(page);
      await expect(page.locator("dl")).toContainText(/grants\s*could not be read$/);
      await expectDesignRules(page);
    });
  }

  test("grants that can no longer be reread are marked as the last known ones", async ({
    page,
  }) => {
    app = await serveConsole(server({ host: false, oidc: false }));
    await page.clock.install();
    await signInWithToken(page, app.url);
    await openAccess(page);
    await expect(page.locator("dl")).toContainText(/grants\s*read$/);
    await page.route("**/v1/auth/me", (route) =>
      fulfill(route, { ...ok({}), malformed: "grants without any field" }),
    );
    await page.getByRole("link", { name: "Environments" }).first().click();
    // Past the minute the last answer counts as fresh.
    await page.clock.fastForward(61_000);
    await openAccess(page);
    await expect(page.locator("dl")).toContainText(
      /grants\s*read \(last known, could not be refreshed\)$/,
    );
    await expectDesignRules(page);
  });

  for (const status of [403, 404]) {
    test(`grants a server answers ${status} keep the usual text`, async ({ page }) => {
      app = await serveConsole(server({ host: false, oidc: false }));
      await page.route("**/v1/auth/me", (route) => fulfill(route, { status, body: {} }));
      await signInWithToken(page, app.url);
      await openAccess(page);
      await expect(page.locator("dl")).toContainText("decided by the server for each request");
    });
  }
});

test.describe("sign-in settings that cannot be read", () => {
  let app: MockBackend;
  test.afterEach(async () => {
    await app.close();
  });

  const { issuer: _, ...withoutIssuer } = OIDC;
  for (const [name, answer] of unreadable(withoutIssuer, { ...OIDC, scopes: "openid" })) {
    test(`${name} is reported and leaves token sign-in`, async ({ page }) => {
      app = await serveConsole(server({ host: false, oidc: true }));
      await page.route("**/v1/auth/oidc", answer);
      await page.goto(app.url);
      await expect(page.getByRole("alert")).toHaveText(
        "Single sign-on settings could not be read. Reload to try again.",
      );
      await expectDesignRules(page);
      await signInWithToken(page, app.url);
    });
  }

  test("a sign-in callback does not claim the server has no single sign-on", async ({ page }) => {
    app = await serveConsole(server({ host: false, oidc: true }));
    await page.route("**/v1/auth/oidc", dropConnection);
    await page.goto(`${app.url}auth/callback?code=c&state=s`);
    await expect(
      page.getByText("Single sign-on settings could not be read. Reload to try again."),
    ).toBeVisible();
    await expect(page.getByText("This server has no OIDC sign-in.")).toHaveCount(0);
  });
});

for (const viewport of [
  { name: "desktop", width: 1280, height: 800 },
  { name: "phone", width: 390, height: 844 },
]) {
  test.describe(`sign-in at ${viewport.name} width`, () => {
    test.use({ viewport: { width: viewport.width, height: viewport.height } });
    let app: MockBackend;
    test.afterEach(async () => {
      await app.close();
    });

    test("without OIDC or a host account, it shows the SSH forward and a token", async ({
      page,
    }) => {
      app = await serveConsole(server({ host: false, oidc: false }));
      await page.goto(app.url);
      await expect(page.getByText("ssh -L 8080:/run/tenkai/tenkai.sock <server>")).toBeVisible();
      await expect(page.getByLabel("Platform token")).toBeVisible();
      await page.getByRole("button", { name: "Check again" }).click();
      await expect(page.getByRole("alert")).toHaveText(
        "This connection is not a host account with Tenkai access.",
      );
      await expectDesignRules(page);
    });

    test("with OIDC, it offers the organisation as today", async ({ page }) => {
      app = await serveConsole(server({ host: false, oidc: true }));
      await page.goto(app.url);
      await expect(page.getByRole("button", { name: "Sign in with Northwind SSO" })).toBeVisible();
      await expect(page.getByText("Host account")).toHaveCount(0);
      await expect(page.getByRole("button", { name: "Use a token instead" })).toBeVisible();
      await expectDesignRules(page);
    });
  });
}
