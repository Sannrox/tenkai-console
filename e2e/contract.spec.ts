// The contract check every mocked reply goes through. No browser is needed.
import { expect, test } from "@playwright/test";
import { contractProblem } from "./contract";
import { HEALTHZ, environmentEntry } from "./mock-backend";

const reply = (body: unknown, malformed?: string) => ({
  status: 200,
  text: JSON.stringify(body),
  malformed,
});
const environments = (body: unknown, malformed?: string) =>
  contractProblem({ method: "GET", path: "/v1/environments", reply: reply(body, malformed) });
const { name: _, ...unnamed } = environmentEntry("prod");

test("a reply is held to its route's schema, and a mismatch names route and field", () => {
  expect(environments([environmentEntry("prod")])).toBeUndefined();
  expect(environments([unnamed])).toBe(
    "GET /v1/environments: body/0 must have required property 'name'",
  );
});

test("a field the console tolerates missing is still required of a fixture", () => {
  const { version: _version, ...older } = HEALTHZ.body as Record<string, unknown>;
  expect(contractProblem({ method: "GET", path: "/healthz", reply: reply(older) })).toBe(
    "GET /healthz: body must have required property 'version'",
  );
});

test("a request outside the contract fails, dropped or answered, whatever the marker", () => {
  const missing = "PATCH /v1/environments: the pinned contract has no such route";
  const asked = { method: "PATCH", path: "/v1/environments" };
  expect(contractProblem(asked)).toBe(missing);
  expect(contractProblem({ ...asked, reply: reply({}, "a reason") })).toBe(missing);
});

test("a literal path wins over a template", () => {
  // `/v1/imports/{id}` has another schema.
  expect(contractProblem({ method: "GET", path: "/v1/imports/staged", reply: reply({}) })).toBe(
    "GET /v1/imports/staged: body must be array",
  );
});

test("a malformed marker needs a reason and a reply that is malformed", () => {
  expect(environments([unnamed], "an entry without a name")).toBeUndefined();
  expect(environments([unnamed], " ")).toBe(
    "GET /v1/environments: a malformed reply needs a reason",
  );
  expect(environments([], "stale")).toBe(
    "GET /v1/environments: matches the contract, but is marked malformed: stale",
  );
});
