// Withdraw a plan that needs approval against a mocked API. Run with `pnpm build && pnpm e2e`.
import { type Page, expect, test } from "@playwright/test";
import type { EnvironmentInspectReport, FleetStatusReport } from "../src/api/tenkai.gen";
import { dropConnection } from "./contract";
import {
  type MockBackend,
  type Reply,
  environmentEntry,
  expectDesignRules,
  openActions,
  openEnvironment,
  serveConsole,
} from "./mock-backend";

const FLEET: FleetStatusReport = {
  environments: [
    {
      id: "env:prod",
      name: "prod",
      description: "fixture",
      subscription_count: 1,
      products_current: 0,
      products_behind: 1,
      products_missing: 0,
      unhealthy: false,
      health_summary: "ok",
      lease_held: false,
      posture: "behind",
    },
  ],
  environment_count: 1,
  environments_current: 0,
  environments_behind: 1,
  environments_unhealthy: 0,
  environments_empty: 0,
};

const PLAN_ID = "tenkai:plan:4f2a9c1e77";
const WITHDRAWN = "withdrawn by alice at 2026-12-01T10:00:00Z: created by mistake";

/** The latest plan needs a person until a withdrawal fails it with the server's detail. */
const inspect = (withdrawn: boolean) =>
  ({
    id: "env:prod",
    name: "prod",
    description: "fixture",
    execution_note: "",
    facts: {},
    lease: { held: false, status: "absent" },
    latest_plan: {
      id: PLAN_ID,
      state: withdrawn ? "failed" : "computed",
      ...(withdrawn ? { status_detail: WITHDRAWN } : {}),
      created_at: 1,
      step_count: 1,
      digest: "sha256:abc",
      approval: { source: "required" },
      steps: [
        {
          id: "s1",
          order: 1,
          product: "api",
          action: "upgrade",
          release_id: "rel:1",
          from: "1.0.0",
          to: "1.1.0",
          instance: "api",
        },
      ],
    },
    subscriptions: [
      {
        product: "api",
        instance: "api",
        channel: "stable",
        head: "1.1.0",
        deployed: "1.0.0",
        state: "behind",
      },
    ],
  }) as unknown as EnvironmentInspectReport;

const ok = (body: unknown): Reply => ({ status: 200, body });

/** `withdraw` undefined: a server without the route answers the default 404. */
type World = { withdrawn: boolean; withdraw?: Reply };

const serve = (world: World) =>
  serveConsole((rawPath, request) => {
    const path = decodeURIComponent(rawPath);
    if (path === "/v1/auth/oidc") {
      return { status: 404, body: { error: "no oidc client" } };
    }
    if (path === "/v1/auth/me") {
      return ok({
        principal: "host:uid:1000",
        kind: "human",
        capabilities: ["read", "management"],
        user: "alice",
        groups: [],
        source: "host",
      });
    }
    if (path === "/v1/fleet/status") {
      return ok(FLEET);
    }
    if (path === "/v1/environments") {
      return ok([environmentEntry("prod")]);
    }
    if (path === "/v1/channels") {
      return ok({ items: [] });
    }
    if (path === "/v1/environments/prod") {
      return ok(inspect(world.withdrawn));
    }
    if (path === "/v1/environments/prod/approval-policy") {
      return ok({ configured: true, mode: "human" });
    }
    if (path === `/v1/plans/${PLAN_ID}/approvals`) {
      return ok({
        plan_id: PLAN_ID,
        plan_digest: "sha256:abc",
        purpose: "execute_plan",
        required: 1,
        exclude_requester: false,
        missing: 1,
      });
    }
    if (path === `/v1/plans/${PLAN_ID}/withdraw` && request.method === "POST" && world.withdraw) {
      world.withdrawn = world.withdraw.status === 200;
      return world.withdraw;
    }
    return undefined;
  });

const withdrawPosts = (app: MockBackend) =>
  app.sent.filter((sent) => sent.method === "POST" && sent.path.endsWith("/withdraw"));

const withdraw = async (page: Page, reason: string) => {
  await (await openActions(page)).getByRole("menuitem", { name: "Withdraw plan" }).click();
  await page.getByLabel("Withdrawal reason").fill(reason);
  await page.getByRole("button", { name: "Withdraw plan" }).click();
  await page.getByRole("button", { name: "Withdraw plan 4f2a9c1e on prod" }).click();
};

test.describe("plan withdraw", () => {
  test.use({ viewport: { width: 1280, height: 800 } });
  let app: MockBackend;
  test.afterEach(async () => {
    await app.close();
  });

  test("withdraws a plan that needs approval with one request", async ({ page }) => {
    app = await serve({
      withdrawn: false,
      withdraw: ok({ version: 1, operation: "withdraw", message: `plan ${PLAN_ID} ${WITHDRAWN}` }),
    });
    await page.goto(app.url);
    await openEnvironment(page);
    await expect(page.getByText("needs approval")).toBeVisible();

    const sent = page.waitForRequest((request) => request.url().endsWith("/withdraw"));
    await withdraw(page, "created by mistake");
    expect((await sent).postDataJSON()).toEqual({
      version: 1,
      operation: "withdraw",
      environment: "prod",
      reason: "created by mistake",
    });
    await expect(page.getByRole("status").filter({ hasText: WITHDRAWN })).toBeVisible();
    await expect(page.getByText("needs approval")).toHaveCount(0);
    await expect(page.getByText("pending approval")).toHaveCount(0);
    await expect(page.getByRole("cell", { name: "withdrawn" })).toBeVisible();
    await expectDesignRules(page);

    await (await openActions(page)).getByRole("menuitem", { name: "Open plan" }).click();
    await expect(page.getByRole("heading", { name: "Steps" })).toBeVisible();
    await expect(page.getByText(WITHDRAWN)).toBeVisible();
    await expect(page.getByRole("button", { name: "Apply" })).toHaveCount(0);
    await expect(page.getByRole("button", { name: "Approve only" })).toHaveCount(0);
    await expect(
      (await openActions(page)).getByRole("menuitem", { name: "Withdraw plan" }),
    ).toHaveCount(0);
    await page.keyboard.press("Escape");
    await expectDesignRules(page);
    expect(withdrawPosts(app)).toHaveLength(1);
  });

  test("reads a lost answer as unknown and does not retry", async ({ page }) => {
    app = await serve({ withdrawn: false, withdraw: ok({}) });
    await page.route("**/withdraw", dropConnection);
    let posts = 0;
    page.on("request", (request) => {
      if (request.url().endsWith("/withdraw")) {
        posts += 1;
      }
    });
    await page.goto(app.url);
    await openEnvironment(page);
    await (await openActions(page)).getByRole("menuitem", { name: "Open plan" }).click();
    await withdraw(page, "created by mistake");
    await expect(page.getByRole("status").first()).toHaveText(
      "No answer from the server; the outcome is unknown until the next inspect.",
    );
    await page.waitForLoadState("networkidle");
    expect(posts).toBe(1);
    await expectDesignRules(page);
  });

  test("hides Withdraw once the server shows it has no such operation", async ({ page }) => {
    app = await serve({ withdrawn: false });
    await page.goto(app.url);
    await openEnvironment(page);
    await withdraw(page, "created by mistake");
    await expect(page.getByRole("alert")).toHaveText("This server cannot withdraw plans.");
    await expect(
      (await openActions(page)).getByRole("menuitem", { name: "Withdraw plan" }),
    ).toHaveCount(0);
    await expect(page.getByText("needs approval")).toBeVisible();
    await expectDesignRules(page);
  });
});
