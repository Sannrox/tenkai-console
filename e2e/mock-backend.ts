import { readFile } from "node:fs/promises";
import { type IncomingMessage, type Server, createServer } from "node:http";
import { extname, join, normalize } from "node:path";
import { type Page, type Route, expect } from "@playwright/test";
import type { EnvironmentListEntry } from "../src/api/tenkai.gen";
import { checkExchange, dropConnection, fulfill } from "./contract";

/**
 * One mocked API answer; `undefined` from a route handler means "not mocked".
 * A 2xx body must match the pinned contract unless `malformed` says why not.
 */
export type Reply = { status: number; body: unknown; malformed?: string };
export type Routes = (path: string, request: IncomingMessage) => Reply | undefined;

/** What the console sent, for asserting the requests a scenario made. */
export type Sent = {
  method: string;
  path: string;
  search: string;
  authorization: string | undefined;
};

export type MockBackend = { url: string; sent: Sent[]; close: () => Promise<void> };

const contentTypes: Record<string, string> = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
};

/** The policy tenkai-server sends with every console file: no eval, no inline script. */
const CONSOLE_CSP =
  "default-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; " +
  "form-action 'self'; frame-ancestors 'none'";

export const HEALTHZ: Reply = {
  status: 200,
  body: {
    status: "ok",
    version: "0.0.0",
    profile: "fixture",
    capabilities: [],
    contracts: ["tenkai.http.v1"],
  },
};

/** One `v1/environments` row, complete by the contract: the console decodes it. */
export const environmentEntry = (name: string): EnvironmentListEntry => ({
  id: `env:${name}`,
  name,
  description: "fixture",
  deployed_product_count: 1,
  lease_held: false,
  subscription_count: 1,
});

/**
 * Serves a built console at /ui/ and a mocked API at /, as tenkai-server does,
 * on an ephemeral loopback port. `/healthz` and unmocked `/v1/` routes default
 * to a compatible server and 404. An exchange outside the pinned contract
 * fails the test.
 */
export const serveConsole = (routes: Routes, dist = "dist") =>
  new Promise<MockBackend>((resolve) => {
    const sent: Sent[] = [];
    const server: Server = createServer((request, response) => {
      const url = new URL(request.url ?? "/", "http://local");
      const path = url.pathname;
      const json = ({ status, body, malformed }: Reply) => {
        const text = JSON.stringify(body);
        response.writeHead(status, { "content-type": "application/json" });
        response.end(text);
        // The contract covers JSON over HTTP, not the debug session's WebSocket.
        if (request.headers.upgrade !== "websocket") {
          checkExchange({
            method: request.method ?? "GET",
            path,
            reply: { status, text, malformed },
          });
        }
      };
      if (path === "/healthz" || path.startsWith("/v1/")) {
        sent.push({
          method: request.method ?? "GET",
          path,
          search: url.search,
          authorization: request.headers.authorization,
        });
        json(
          routes(path, request) ??
            (path === "/healthz" ? HEALTHZ : { status: 404, body: { error: "not found" } }),
        );
        return;
      }
      response.setHeader("content-security-policy", CONSOLE_CSP);
      const file = normalize(path.replace(/^\/ui\/?/, "") || "index.html");
      readFile(join(dist, file.endsWith("/") || file === "." ? "index.html" : file))
        .then((body) => {
          response.writeHead(200, { "content-type": contentTypes[extname(file)] ?? "text/html" });
          response.end(body);
        })
        .catch(() =>
          readFile(join(dist, "index.html"), "utf8").then((html) => {
            // Like Tenkai, a deep route's shell climbs back to the console
            // root, so relative asset and API URLs resolve.
            const depth = path.replace(/^\/ui\//, "").split("/").length - 1;
            response.end(
              depth > 0
                ? html.replace("<head>", `<head><base href="${"../".repeat(depth)}">`)
                : html,
            );
          }),
        );
    });
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      const port = typeof address === "object" && address ? address.port : 0;
      resolve({
        url: `http://127.0.0.1:${port}/ui/`,
        sent,
        close: () =>
          new Promise((done) => {
            server.closeAllConnections();
            server.close(() => done());
          }),
      });
    });
  });

/**
 * The ways a read can fail without a refusal: two bodies outside the contract,
 * one that is not JSON, and no answer. Each entry is a name and a `page.route`
 * handler.
 */
export const unreadable = (missingField: unknown, wrongType: unknown) =>
  [
    [
      "a missing field",
      (route: Route) =>
        fulfill(route, { status: 200, body: missingField, malformed: "a field is missing" }),
    ],
    [
      "a wrong type",
      (route: Route) =>
        fulfill(route, { status: 200, body: wrongType, malformed: "a field has the wrong type" }),
    ],
    [
      "a body that is not JSON",
      (route: Route) =>
        fulfill(route, {
          status: 200,
          contentType: "text/html",
          body: "<html></html>",
          malformed: "not JSON",
        }),
    ],
    ["a dropped connection", dropConnection],
  ] as const;

// Visible text must not leak internals: decision or issue numbers, raw
// statuses, API paths, or stack traces. Copy rules ban em dashes.
const INTERNAL = /\bADR\b|#\d+|HTTP \d{3}|\/v1\/|\bat \w+ \(|Error:|—/;

/** Design rules every console scenario holds to, at any viewport. */
export const expectDesignRules = async (page: Page) => {
  expect(await page.locator("body").textContent()).not.toMatch(INTERNAL);
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
};

/** Opens a sidebar place. On a phone, Env and Rel are on the bar; the rest go through More. */
export const openApp = async (
  page: Page,
  name: "Environments" | "Releases" | "Exposure" | "Runners" | "Platform",
) => {
  const main = page.getByRole("navigation", { name: "Main" });
  const fromMain = main.getByRole("link", { name, exact: true });
  const short = name === "Environments" ? "Env" : name === "Releases" ? "Rel" : undefined;
  const fromPhone = short
    ? main.getByRole("link", { name: short, exact: true })
    : main.getByRole("link", { name: "More" });
  await fromMain.or(fromPhone).waitFor();
  if (await fromMain.isVisible()) {
    await fromMain.click();
    return;
  }
  await fromPhone.click();
  if (!short) {
    await page.getByRole("link", { name, exact: true }).click();
  }
};

/** List, then the named environment object page. */
export const openEnvironment = async (page: Page, name = "prod") => {
  await openApp(page, "Environments");
  await page
    .getByRole("region", { name: "Environments" })
    .getByRole("row")
    .filter({ has: page.getByRole("cell", { name, exact: true }) })
    .first()
    .click();
  await expect(page.getByRole("heading", { name, exact: true })).toBeVisible();
};

export type EnvironmentTab =
  | "Overview"
  | "Instances"
  | "History"
  | "Settings"
  | "Security"
  | "Linked";

/** Object-page tab by visible name. */
export const openEnvironmentTab = async (page: Page, tab: EnvironmentTab) => {
  await page
    .getByRole("navigation", { name: "Environment" })
    .getByRole("link", { name: tab, exact: true })
    .click();
};

/** Console `/ui/` prefix, including a path prefix in front of it. */
const uiBase = (pathname: string): string => {
  const marker = pathname.indexOf("/ui");
  if (marker < 0) {
    return pathname.endsWith("/") ? pathname : `${pathname}/`;
  }
  return `${pathname.slice(0, marker + 3)}/`;
};

/** Object URL from the signed-in shell. Nested `/ui/` assets cannot be a full load. */
export const gotoProduct = async (page: Page, product = "api") => {
  await page.evaluate(
    ({ name, path }) => {
      history.pushState({}, "", `${path}products/${encodeURIComponent(name)}`);
      window.dispatchEvent(new PopStateEvent("popstate"));
    },
    { name: product, path: uiBase(new URL(page.url()).pathname) },
  );
  await expect(page.getByRole("heading", { name: product, exact: true })).toBeVisible();
};

export const gotoRelease = async (page: Page, product: string, version: string) => {
  await page.evaluate(
    ({ product: name, version: ver, path }) => {
      history.pushState(
        {},
        "",
        `${path}releases/${encodeURIComponent(name)}/${encodeURIComponent(ver)}`,
      );
      window.dispatchEvent(new PopStateEvent("popstate"));
    },
    { product, version, path: uiBase(new URL(page.url()).pathname) },
  );
  await expect(
    page.getByRole("heading", { name: `${product}@${version}`, exact: true }),
  ).toBeVisible();
};

/** Releases table, then the named product object. */
export const openProduct = async (page: Page, product = "api") => {
  await openApp(page, "Releases");
  await page.getByRole("link", { name: product, exact: true }).click();
  await expect(page.getByRole("heading", { name: product, exact: true })).toBeVisible();
};

export type ProductTab = "Overview" | "Recalls" | "Linked";

export const openProductTab = async (page: Page, tab: ProductTab) => {
  await page
    .getByRole("navigation", { name: "Product" })
    .getByRole("link", { name: tab, exact: true })
    .click();
};

/** Product object, then the named version. */
export const openRelease = async (page: Page, product: string, version: string) => {
  await openProduct(page, product);
  await page.getByRole("link", { name: version, exact: true }).first().click();
  await expect(
    page.getByRole("heading", { name: `${product}@${version}`, exact: true }),
  ).toBeVisible();
};

/** Heading corner Actions. The menu stays open until the caller picks an item. */
export const openActions = async (page: Page) => {
  await page.getByRole("button", { name: "Actions" }).click();
  const menu = page.getByRole("menu");
  await expect(menu).toBeVisible();
  return menu;
};
