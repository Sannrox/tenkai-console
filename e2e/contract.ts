import { appendFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { type Route, expect } from "@playwright/test";
import { Ajv2020 } from "ajv/dist/2020.js";
import { outputDir } from "../playwright.config";
import type { Reply } from "./mock-backend";

// The pinned contract, checked as written. The console's own decoders accept
// more on purpose: they let fields an older server omits be absent, and skip
// integer and range limits.
const { $defs, routes: contract } = JSON.parse(
  readFileSync("api/tenkai-http-v1.schema.json", "utf8"),
) as { $defs: object; routes: { method: string; path: string; response: object | true }[] };

const ajv = new Ajv2020({ strictTypes: false, validateFormats: false });

const routes = contract.map(({ method, path, response }) => ({
  method,
  path,
  segments: path.split("/"),
  // A route that answers `true` sends a file, not JSON.
  schema: response === true ? undefined : { ...response, $defs },
}));

const isParameter = (segment: string) => segment.startsWith("{");

/** The contract route a request reaches: the first match, in contract order. */
const routeOf = (method: string, path: string) => {
  const asked = path.split("/");
  return routes.find(
    (route) =>
      route.method === method &&
      route.segments.length === asked.length &&
      route.segments.every((segment, at) => isParameter(segment) || segment === asked[at]),
  );
};

const bodyProblem = (schema: object, text: string | undefined) => {
  let body: unknown;
  try {
    body = JSON.parse(text ?? "");
  } catch {
    return "body is not JSON";
  }
  return ajv.validate(schema, body) ? undefined : ajv.errorsText(ajv.errors, { dataVar: "body" });
};

/** One mocked exchange. `reply` is absent when the connection is dropped. */
export type Exchange = {
  method: string;
  path: string;
  reply?: { status: number; text: string | undefined; malformed?: string | undefined };
};

/** What the pinned contract does not allow in an exchange, naming its route. */
export const contractProblem = ({ method, path, reply }: Exchange): string | undefined => {
  const route = routeOf(method, path);
  if (!route) {
    return `${method} ${path}: the pinned contract has no such route`;
  }
  if (!reply || reply.status < 200 || reply.status > 299 || !route.schema) {
    return undefined;
  }
  const { malformed, text } = reply;
  let problem = bodyProblem(route.schema, text);
  if (malformed !== undefined) {
    if (malformed.trim() === "") {
      problem = "a malformed reply needs a reason";
    } else {
      problem = problem ? undefined : `matches the contract, but is marked malformed: ${malformed}`;
    }
  }
  return problem && `${method} ${route.path}: ${problem}`;
};

// The run's record of problems. The runner empties this directory at the start.
const RECORD = join(outputDir, "contract-problems.txt");

/**
 * Fails the running test on an exchange outside the contract, without stopping
 * it. A request can outlive its test, when there is none left to fail, so the
 * problem is first put on record for `failOnRecord`.
 */
export const checkExchange = (exchange: Exchange) => {
  const problem = contractProblem(exchange);
  if (problem) {
    mkdirSync(outputDir, { recursive: true });
    appendFileSync(RECORD, `${problem}\n`);
    expect.soft(problem, problem).toBeUndefined();
  }
};

/** The runner's global teardown: a recorded problem fails the run, whichever test it outlived. */
export default function failOnRecord() {
  if (existsSync(RECORD)) {
    const problems = new Set(readFileSync(RECORD, "utf8").trim().split("\n"));
    throw new Error(`Mocked exchanges outside the contract:\n${[...problems].join("\n")}`);
  }
}

const exchangeOf = (route: Route) => ({
  method: route.request().method(),
  path: new URL(route.request().url()).pathname,
});

/**
 * Answers an intercepted request, as `serveConsole` answers the others. Lint
 * keeps specs off `route.fulfill`. With `contentType`, `body` is sent as is.
 */
export const fulfill = (
  route: Route,
  { status, body, malformed, contentType }: Reply & { contentType?: string },
) => {
  const text = contentType === undefined ? JSON.stringify(body) : String(body);
  checkExchange({ ...exchangeOf(route), reply: { status, text, malformed } });
  // oxlint-disable-next-line eslint/no-restricted-properties -- the checked way to answer
  return route.fulfill({ status, contentType: contentType ?? "application/json", body: text });
};

/** Drops an intercepted request's connection; its route must still exist. */
export const dropConnection = (route: Route) => {
  checkExchange(exchangeOf(route));
  // oxlint-disable-next-line eslint/no-restricted-properties -- the checked way to drop
  return route.abort("connectionreset");
};
