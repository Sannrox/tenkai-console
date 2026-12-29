// Environment object page tabs and deep links. Run with `pnpm build && pnpm e2e`.
import { expect, test, type Page } from "@playwright/test";
import type { FleetStatusReport } from "../src/api/tenkai.gen";
import { fulfill } from "./contract";
import {
  type MockBackend,
  type Reply,
  type Routes,
  environmentEntry,
  expectDesignRules,
  openActions,
  openApp,
  openEnvironment,
  openEnvironmentTab,
  serveConsole,
} from "./mock-backend";

const ok = (body: unknown): Reply => ({ status: 200, body });

const FLEET: FleetStatusReport = {
  environments: [
    {
      id: "env:prod",
      name: "prod",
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

const OPERATOR_ME = {
  principal: "host:uid:1000",
  kind: "human",
  capabilities: ["read", "management"],
  user: "alice",
  groups: ["tenkai-operator"],
  source: "host",
};

const INSPECT = {
  id: "env:prod",
  name: "prod",
  description: "fixture",
  execution_note: "",
  facts: { region: "eu" },
  lease: { held: true, generation: 4, status: "held" },
  latest_plan: null,
  subscriptions: [
    { product: "web", channel: "stable", head: "1.0.0", deployed: "1.0.0", state: "current" },
  ],
};

const ROLLBACK_INSPECT = {
  ...INSPECT,
  subscriptions: [
    { product: "web", channel: "stable", head: "1.1.0", deployed: "1.1.0", state: "current" },
  ],
  latest_plan: {
    id: "tenkai:plan:1",
    state: "succeeded",
    created_at: 1,
    step_count: 1,
    digest: "sha256:abc",
    steps: [
      {
        id: "s1",
        order: 1,
        product: "web",
        release_id: "tenkai:release:web@1.1.0",
        action: "upgrade",
        from: "1.0.0",
        to: "1.1.0",
      },
    ],
  },
};

/** A lease that was held and released keeps its generation. */
const RELEASED_INSPECT = {
  ...INSPECT,
  lease: { held: false, generation: 40, status: "released" },
};

/**
 * Answers holds on prod as tenkai-server does: any generation but `current`
 * is refused as stale. Returns the bodies sent.
 */
const fenceHolds = async (page: Page, current: number) => {
  const holds: { expected_generation: number }[] = [];
  await page.route("**/v1/environments/prod/hold", async (route) => {
    if (route.request().method() !== "POST") {
      await route.fallback();
      return;
    }
    const body = route.request().postDataJSON();
    holds.push(body);
    await fulfill(
      route,
      body.expected_generation === current
        ? ok({ version: 1, operation: "hold", message: "held prod" })
        : {
            status: 409,
            body: {
              error: `stale fencing generation ${body.expected_generation} cannot complete; expected ${current}`,
            },
          },
    );
  });
  return holds;
};

const holdDelivery = async (page: Page) => {
  await page.getByRole("button", { name: "Actions" }).click();
  await page.getByRole("menuitem", { name: "Hold delivery" }).click();
  await page.getByLabel("Hold reason").fill("freeze");
  await page.getByRole("button", { name: "Hold", exact: true }).click();
  await page.getByRole("button", { name: "Hold prod" }).click();
};

const server =
  (inspect: unknown = INSPECT): Routes =>
  (path, request) => {
    if (path === "/v1/auth/oidc") {
      return { status: 404, body: { error: "no oidc client" } };
    }
    if (path === "/v1/auth/me") {
      return ok(OPERATOR_ME);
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
      return ok(inspect);
    }
    if (path === "/v1/environments/prod/hold") {
      return request.method === "POST"
        ? ok({ version: 1, operation: "hold", message: "held prod" })
        : ok({ audit: [] });
    }
    if (path === "/v1/environments/prod/rollback") {
      return ok({ version: 1, operation: "rollback", message: "rolling back prod" });
    }
    if (path === "/v1/environments/prod/retire") {
      return ok({ version: 1, operation: "retire", message: "retired prod" });
    }
    if (path === "/v1/environments/prod/runtime") {
      return ok({ environment: "prod", components: [] });
    }
    if (path === "/v1/environments/prod/dependencies") {
      return ok({ environment: "prod", holds: [], products: [] });
    }
    if (path === "/v1/environments/prod/history") {
      return ok({ items: [] });
    }
    if (path === "/v1/environments/prod/status") {
      return ok([]);
    }
    return undefined;
  };

const tabs = (page: Page) => page.getByRole("navigation", { name: "Environment" });
const shot = (page: Page, name: string) =>
  page.screenshot({ path: test.info().outputPath(`${name}.png`), fullPage: true });

test.describe("environment object page", () => {
  test.use({ viewport: { width: 1280, height: 800 } });
  let app: MockBackend;
  test.afterEach(async () => {
    await app.close();
  });

  test("list stays, object tabs have their own URLs", async ({ page }) => {
    app = await serveConsole(server());
    await page.goto(app.url);
    await openApp(page, "Environments");
    await expect(page.getByRole("heading", { name: "Environments" })).toBeVisible();
    await expect(page.getByText("1 environment, all current")).toBeVisible();
    await expect(page.getByText("list incomplete")).toHaveCount(0);
    await openEnvironment(page);
    await expect(page.getByRole("heading", { name: "prod", exact: true })).toBeVisible();
    await expect(page.getByRole("link", { name: "Open plan" })).toHaveCount(0);
    await expect(
      (await openActions(page)).getByRole("menuitem", { name: "Open plan" }),
    ).toBeVisible();
    await page.getByRole("button", { name: "Actions" }).click();
    await expect(tabs(page).getByRole("link", { name: "Overview" })).toBeVisible();
    expect(new URL(page.url()).pathname.endsWith("/environments/prod")).toBe(true);
    await openEnvironmentTab(page, "Instances");
    expect(new URL(page.url()).pathname.endsWith("/environments/prod/instances")).toBe(true);
    await openEnvironmentTab(page, "History");
    expect(new URL(page.url()).pathname.endsWith("/environments/prod/history")).toBe(true);
    await openEnvironmentTab(page, "Settings");
    expect(new URL(page.url()).pathname.endsWith("/environments/prod/settings")).toBe(true);
    await expect(page.getByLabel("Facts configured")).toHaveText("region=eu");
    await openEnvironmentTab(page, "Security");
    expect(new URL(page.url()).pathname.endsWith("/environments/prod/security")).toBe(true);
    await openEnvironmentTab(page, "Linked");
    expect(new URL(page.url()).pathname.endsWith("/environments/prod/linked")).toBe(true);
    await expect(page.getByRole("heading", { name: "Dependencies" })).toBeVisible();
    await shot(page, "env-linked");
    await openEnvironmentTab(page, "Overview");
    await expect(page.getByRole("heading", { name: "Running" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Plans" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Attention" })).toBeVisible();
    await expect(page.getByRole("columnheader", { name: "Wanted" })).toBeVisible();
    await shot(page, "env-working");
    await openEnvironmentTab(page, "Instances");
    await expect(page.getByRole("columnheader", { name: "Deployed" })).toBeVisible();
    await shot(page, "env-overview");
    await openEnvironmentTab(page, "Settings");
    await expect(page.getByLabel("Facts configured")).toBeVisible();
    await shot(page, "env-settings");
    await expectDesignRules(page);
  });

  test("deep links land on the object and History tab", async ({ page }) => {
    app = await serveConsole(server());
    await page.goto(`${app.url}environments?environment=prod`);
    await expect(page.getByRole("heading", { name: "prod", exact: true })).toBeVisible();
    expect(new URL(page.url()).pathname.endsWith("/environments/prod")).toBe(true);
    await page.goto(`${app.url}environments?environment=prod&instance=web`);
    await expect(page.getByRole("heading", { name: "History" })).toBeVisible();
    expect(new URL(page.url()).search).toContain("instance=web");
    await expectDesignRules(page);
  });

  test("hold from Actions keeps the current request", async ({ page }) => {
    app = await serveConsole(server());
    await page.goto(app.url);
    await openEnvironment(page);
    await page.getByRole("button", { name: "Actions" }).click();
    await page.getByRole("menuitem", { name: "Hold delivery" }).click();
    await page.getByLabel("Hold reason").fill("freeze");
    await page.getByRole("button", { name: "Hold", exact: true }).click();
    const sent = page.waitForRequest((request) =>
      request.url().endsWith("/environments/prod/hold"),
    );
    await page.getByRole("button", { name: "Hold prod" }).click();
    expect((await sent).postDataJSON()).toStrictEqual({
      version: 1,
      operation: "hold",
      environment: "prod",
      expected_generation: 4,
      reason: "freeze",
    });
    expect(
      app.sent.filter((call) => call.method === "POST" && call.path.endsWith("/hold")),
    ).toHaveLength(1);
    await expectDesignRules(page);
  });

  test("hold on a free lease sends the generation it keeps", async ({ page }) => {
    app = await serveConsole(server(RELEASED_INSPECT));
    const holds = await fenceHolds(page, 40);
    await page.goto(app.url);
    await openEnvironment(page);
    await holdDelivery(page);
    await expect(page.getByText("held prod")).toBeVisible();
    expect(holds).toStrictEqual([
      {
        version: 1,
        operation: "hold",
        environment: "prod",
        expected_generation: 40,
        reason: "freeze",
      },
    ]);
    await expectDesignRules(page);
  });

  test("a stale generation shows the refusal and is not resent", async ({ page }) => {
    app = await serveConsole(server(RELEASED_INSPECT));
    const holds = await fenceHolds(page, 41);
    await page.goto(app.url);
    await openEnvironment(page);
    await holdDelivery(page);
    await expect(
      page.getByText("stale fencing generation 40 cannot complete; expected 41"),
    ).toBeVisible();
    await page.waitForLoadState("networkidle");
    expect(holds).toHaveLength(1);
    await expectDesignRules(page);
  });

  test("roll back from Actions keeps the current request", async ({ page }) => {
    app = await serveConsole(server(ROLLBACK_INSPECT));
    await page.goto(app.url);
    await openEnvironment(page);
    await page.getByRole("button", { name: "Actions" }).click();
    await page.getByRole("menuitem", { name: "Roll back" }).click();
    await page.getByRole("button", { name: "Roll back" }).click();
    await page.getByLabel("Reason").fill("bad canary");
    await page.getByLabel("Type prod to confirm").fill("prod");
    const sent = page.waitForRequest((request) =>
      request.url().endsWith("/environments/prod/rollback"),
    );
    await page.getByRole("dialog").getByRole("button", { name: "Roll back" }).click();
    expect((await sent).postDataJSON()).toStrictEqual({
      version: 1,
      operation: "rollback",
      environment: "prod",
      product: "web",
      expected_generation: 4,
      recovery_reason: "bad canary",
    });
    expect(
      app.sent.filter((call) => call.method === "POST" && call.path.endsWith("/rollback")),
    ).toHaveLength(1);
    await expectDesignRules(page);
  });

  test("Actions closes on Escape and outside click", async ({ page }) => {
    app = await serveConsole(server());
    await page.goto(app.url);
    await openEnvironment(page);
    const trigger = page.getByRole("button", { name: "Actions" });
    const menu = page.getByRole("menu");
    await trigger.click();
    await expect(menu).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(menu).toHaveCount(0);
    await expect(trigger).toBeFocused();
    await trigger.click();
    await expect(menu).toBeVisible();
    await page.getByRole("heading", { level: 1 }).click();
    await expect(menu).toHaveCount(0);
  });

  test("Actions opens from the keyboard onto menu items moved by arrow keys", async ({ page }) => {
    app = await serveConsole(server());
    await page.goto(app.url);
    await openEnvironment(page);
    await page.getByRole("button", { name: "Actions" }).focus();
    await page.keyboard.press("Enter");
    const items = page.getByRole("menu", { name: "Actions" }).getByRole("menuitem");
    await expect(items.first()).toBeFocused();
    expect(await items.count()).toBeGreaterThan(1);
    await page.keyboard.press("ArrowDown");
    await expect(items.nth(1)).toBeFocused();
    await page.keyboard.press("ArrowUp");
    await expect(items.first()).toBeFocused();
    await expectDesignRules(page);
  });

  test("picking a form from Actions with the keyboard puts focus in the form", async ({ page }) => {
    app = await serveConsole(server());
    await page.goto(app.url);
    await openEnvironment(page);
    const trigger = page.getByRole("button", { name: "Actions" });
    const pick = async (name: string) => {
      await trigger.focus();
      await page.keyboard.press("Enter");
      const item = page.getByRole("menuitem", { name });
      while (!(await item.evaluate((node) => node === document.activeElement))) {
        await page.keyboard.press("ArrowDown");
      }
      await page.keyboard.press("Enter");
    };
    await pick("Hold delivery");
    await expect(page.getByLabel("Hold reason")).toBeFocused();
    await pick("Retire");
    await expect(page.getByLabel("Retirement reason")).toBeFocused();
    await expectDesignRules(page);
  });

  test("retire from Actions keeps the current request", async ({ page }) => {
    app = await serveConsole(server());
    await page.goto(app.url);
    await openEnvironment(page);
    await page.getByRole("button", { name: "Actions" }).click();
    await page.getByRole("menuitem", { name: "Retire" }).click();
    await page.getByLabel("Retirement reason").fill("done");
    const sent = page.waitForRequest((request) =>
      request.url().endsWith("/environments/prod/retire"),
    );
    await page.getByRole("button", { name: "Retire" }).click();
    expect((await sent).postDataJSON()).toStrictEqual({
      version: 1,
      operation: "retire",
      reason: "done",
    });
    expect(
      app.sent.filter((call) => call.method === "POST" && call.path.endsWith("/retire")),
    ).toHaveLength(1);
    await expectDesignRules(page);
  });
});

test.describe("environment object page on a phone", () => {
  test.use({ viewport: { width: 390, height: 844 } });
  let app: MockBackend;
  test.afterEach(async () => {
    await app.close();
  });

  test("tabs fit without leaking internals", async ({ page }) => {
    app = await serveConsole(server());
    await page.goto(app.url);
    await openEnvironment(page);
    await expect(tabs(page).getByRole("link", { name: "Overview" })).toBeVisible();
    await shot(page, "phone-env");
    await expectDesignRules(page);
  });
});
