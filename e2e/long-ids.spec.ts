// Real-length plan ids and environment names must not scroll the page sideways.
// Run with `pnpm build && pnpm e2e`.
import { expect, test, type Page } from "@playwright/test";
import type { FleetStatusReport } from "../src/api/tenkai.gen";
import { type MockBackend, type Reply, expectDesignRules, serveConsole } from "./mock-backend";

const ok = (body: unknown): Reply => ({ status: 200, body });

const HEX = "3f9a1c2e".repeat(8);
const PLAN_ID = `tenkai:plan:prod:42:${HEX}`;
const LONG_NAME = "edge".repeat(100);

const row = (name: string) => ({
  id: `env:${name}`,
  name,
  description: "fixture",
  subscription_count: 1,
  products_current: 1,
  products_behind: 0,
  products_missing: 0,
  unhealthy: false,
  health_summary: "ok",
  lease_held: false,
  posture: "current" as const,
});

const FLEET: FleetStatusReport = {
  environments: [row("prod"), row(LONG_NAME)],
  environment_count: 2,
  environments_current: 2,
  environments_behind: 0,
  environments_unhealthy: 0,
  environments_empty: 0,
};

const PLAN = {
  id: PLAN_ID,
  state: "blocked",
  created_at: 1,
  step_count: 1,
  digest: "sha256:abc",
  approval: { source: "required" },
  steps: [
    {
      id: "s1",
      order: 1,
      product: "api",
      release_id: "tenkai:release:api@1.1.0",
      action: "upgrade",
      from: "1.0.0",
      to: "1.1.0",
    },
  ],
};

const inspect = (name: string) => ({
  id: `env:${name}`,
  name,
  description: "fixture",
  execution_note: "",
  facts: {},
  lease: { held: true, generation: 42, status: "held" },
  latest_plan: name === "prod" ? PLAN : undefined,
  subscriptions: [
    { product: "api", channel: "stable", head: "1.1.0", deployed: "1.0.0", state: "behind" },
  ],
});

const EVENTS = {
  events: [
    {
      cursor: "1",
      kind: "target_failed",
      occurred_at: 1_700_000_000_000,
      resource: PLAN_ID,
      environment: "prod",
    },
  ],
  next_cursor: "1",
};

const routes = (raw: string): Reply | undefined => {
  const path = decodeURIComponent(raw);
  if (path === "/v1/auth/oidc") {
    return { status: 404, body: { error: "no oidc client" } };
  }
  if (path === "/v1/auth/me") {
    return ok({ principal: "management", kind: "management", capabilities: ["read"] });
  }
  if (path === "/v1/fleet/status") {
    return ok(FLEET);
  }
  if (path === "/v1/environments") {
    return ok([]);
  }
  if (path === "/v1/channels") {
    return ok({ items: [] });
  }
  if (path === "/v1/runners") {
    return ok({ runners: [] });
  }
  if (path === "/v1/events") {
    return ok(EVENTS);
  }
  if (path === `/v1/plans/${PLAN_ID}`) {
    return ok(PLAN);
  }
  for (const name of ["prod", LONG_NAME]) {
    if (path === `/v1/environments/${name}`) {
      return ok(inspect(name));
    }
  }
  return undefined;
};

const signIn = async (page: Page, url: string) => {
  await page.goto(url);
  await page.getByLabel("Platform token").fill("fixture-token");
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Environments", level: 1 })).toBeVisible();
};

/** Client-side navigation, so the in-memory session survives. */
const visit = (page: Page, url: string, path: string) =>
  page.evaluate((to) => {
    history.pushState({}, "", to);
    dispatchEvent(new PopStateEvent("popstate"));
  }, new URL(path, url).pathname);

for (const [width, height] of [
  [390, 844],
  [1440, 900],
] as const) {
  test.describe(`long ids at ${width}px`, () => {
    test.use({ viewport: { width, height } });
    let app: MockBackend;
    test.afterEach(async () => {
      await app.close();
    });

    test("plan ids and long names wrap or shorten, never scroll sideways", async ({ page }) => {
      app = await serveConsole(routes);
      await signIn(page, app.url);
      const short = HEX.slice(0, 8);
      const pages: ReadonlyArray<[string, string]> = [
        ["attention", short],
        ["environments/prod", `${short} needs approval`],
        ["environments/prod/plan", PLAN_ID],
        [`plans/${encodeURIComponent(PLAN_ID)}`, PLAN_ID],
        [`environments/${LONG_NAME}`, LONG_NAME],
      ];
      for (const [path, text] of pages) {
        await visit(page, app.url, path);
        await expect(page.getByRole("main").getByText(text).first()).toBeVisible();
        await expectDesignRules(page);
      }
      // Lists show the short id; the full id stays on hover.
      await visit(page, app.url, "attention");
      await expect(page.getByRole("main").getByTitle(PLAN_ID).first()).toBeVisible();
      await page.keyboard.press("Control+k");
      await page
        .getByRole("dialog", { name: "Search" })
        .getByRole("textbox", { name: "Search" })
        .fill(`tenkai:plan:${"a".repeat(5000)}`);
      await expectDesignRules(page);
    });

    test("a long name wraps in the Environments table instead of widening it", async ({ page }) => {
      app = await serveConsole(routes);
      await signIn(page, app.url);
      const table = page.getByRole("region", { name: "Environments" });
      const cell = table.getByRole("cell", { name: LONG_NAME });
      await expect(cell).toBeVisible();
      const fit = await cell.evaluate((td) => {
        const region = td.closest('[role="region"]') as HTMLElement;
        return {
          clipped: td.scrollWidth > td.clientWidth,
          cell: td.getBoundingClientRect().width,
          view: region.clientWidth,
          overflow: region.scrollWidth > region.clientWidth,
        };
      });
      expect(fit.clipped).toBe(false);
      expect(fit.cell).toBeLessThanOrEqual(fit.view);
      // At 390 the other columns alone exceed the viewport, so only desktop fits whole.
      if (width >= 1024) {
        expect(fit.overflow).toBe(false);
      }
      await expectDesignRules(page);
    });
  });
}
