// Tenkai HTTP contract: vendored schema and generated types.
// api/tenkai.pin holds "<ref> <schema sha256>", the same shape as tenkai's own
// ui/console.pin. <ref> is a release tag, or a full commit on tenkai main while
// the console builds UI for features that ship in the next tenkai release.
//   node scripts/api.mjs sync <tag>     download the release's schema asset, check it against
//                                       the release SHA256SUMS, then pin and regenerate
//   node scripts/api.mjs sync <commit>  vendor the schema at a commit on tenkai main, then
//                                       pin and regenerate
//   node scripts/api.mjs gen         write src/api/tenkai.gen.ts (types and response decoders)
//                                    from the vendored schema
//   node scripts/api.mjs check       fail when the schema does not match the pin or the types are stale
//   node scripts/api.mjs drift       fail when the pin is behind tenkai's latest release
import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { compile } from "json-schema-to-typescript";

const SCHEMA = "api/tenkai-http-v1.schema.json";
const ASSET = "tenkai-http-v1.schema.json";
const PIN = "api/tenkai.pin";
const OUT = "src/api/tenkai.gen.ts";
const RELEASES = "https://github.com/Sannrox/tenkai/releases";
const REPO_API = "https://api.github.com/repos/Sannrox/tenkai";
const CONTRACT = "tenkai.http.v1";
const TAG = /^v\d+\.\d+\.\d+$/;
const COMMIT = /^[0-9a-f]{40}$/;

const sha256 = (text) => createHash("sha256").update(text).digest("hex");

const readPin = async () => {
  const [ref, digest] = (await readFile(PIN, "utf8")).trim().split(/\s+/);
  if (!(TAG.test(ref ?? "") || COMMIT.test(ref ?? "")) || !/^[0-9a-f]{64}$/.test(digest ?? "")) {
    throw new Error(`${PIN} must be "<vX.Y.Z or 40-hex commit> <sha256>"`);
  }
  return { ref, digest };
};

const get = async (url, accept) => {
  const response = await fetch(url, accept ? { headers: { accept } } : undefined);
  if (!response.ok) {
    throw new Error(`${url}: HTTP ${response.status}`);
  }
  return response;
};

const download = async (tag, name) => (await get(`${RELEASES}/download/${tag}/${name}`)).text();

// How `head` relates to `base` in tenkai history: "ahead", "identical", "behind", or "diverged".
const compare = async (base, head) =>
  (await (await get(`${REPO_API}/compare/${base}...${head}`, "application/vnd.github+json")).json())
    .status;

// A release schema must match the release SHA256SUMS. A commit has no published
// checksum, so it must be on tenkai main and keep the contract id the server
// reports on /healthz.
const fetchSchema = async (ref) => {
  if (TAG.test(ref)) {
    const [schema, sums] = await Promise.all([download(ref, ASSET), download(ref, "SHA256SUMS")]);
    const listed = sums
      .split("\n")
      .map((line) => line.trim().split(/\s+/))
      .find(([, name]) => name === ASSET)?.[0];
    if (listed !== sha256(schema)) {
      throw new Error(
        `${ASSET} at ${ref} has sha256 ${sha256(schema)}, SHA256SUMS lists ${listed}`,
      );
    }
    return schema;
  }
  if (!COMMIT.test(ref)) {
    throw new Error("sync needs a tenkai release tag (vX.Y.Z) or a full 40-hex commit on main");
  }
  if (!["behind", "identical"].includes(await compare("main", ref))) {
    throw new Error(`${ref} is not on tenkai main`);
  }
  const schema = await (
    await get(`https://raw.githubusercontent.com/Sannrox/tenkai/${ref}/${SCHEMA}`)
  ).text();
  const id = JSON.parse(schema).$id;
  if (id !== CONTRACT) {
    throw new Error(`${SCHEMA} at ${ref} is contract ${id}, expected ${CONTRACT}`);
  }
  return schema;
};

// Response fields that became required inside this contract version. A server
// from before that omits them, and the console still accepts it, so types and
// decoders keep them optional. A sync that brings another one adds it here.
const LATE_REQUIRED = {
  ExportEntry: ["expired"],
  GrantRuleList: ["unreadable"],
  GrantRuleView: ["applied"],
  ServiceStatus: ["version"],
  TrustPosture: ["runtime_client_cert_required"],
};

const readContract = async () => {
  const doc = JSON.parse(await readFile(SCHEMA, "utf8"));
  for (const [name, fields] of Object.entries(LATE_REQUIRED)) {
    const schema = doc.$defs[name];
    for (const field of fields) {
      if (!schema?.required?.includes(field)) {
        throw new Error(`${name}.${field} is not a required contract field; update LATE_REQUIRED`);
      }
    }
    schema.required = schema.required.filter((field) => !fields.includes(field));
  }
  return doc;
};

const refName = (ref) => ref.slice("#/$defs/".length);

const PRIMITIVES = {
  string: '"string"',
  boolean: '"boolean"',
  integer: '"number"',
  number: '"number"',
  null: '"null"',
};

const literal = (value) => {
  if (typeof value !== "string" || /['\\]/.test(value)) {
    throw new Error(`no decoder for the literal ${JSON.stringify(value)}`);
  }
  return JSON.stringify(`'${value}'`);
};

const union = (parts) => parts.reduce((left, right) => `[${left}, "|", ${right}]`);

// Keywords that narrow a value without changing its generated type.
const IGNORED = new Set(["description", "default", "format", "minimum", "uniqueItems"]);

// One schema as an ArkType definition, in source form. It covers the keywords
// the contract uses and fails on any other, so a new one is never unchecked.
const definition = (schema) => {
  const {
    $ref,
    type,
    const: constant,
    enum: values,
    oneOf,
    anyOf = oneOf,
    items,
    properties,
    required = [],
    additionalProperties,
    ...rest
  } = schema;
  const unknown = Object.keys(rest).filter((key) => !IGNORED.has(key));
  if (unknown.length > 0 || (properties && anyOf)) {
    throw new Error(`no decoder for the schema ${JSON.stringify(schema).slice(0, 200)}`);
  }
  if ($ref) {
    return `${refName($ref)}.node()`;
  }
  if (anyOf) {
    return union(anyOf.map(definition));
  }
  if (constant !== undefined) {
    return literal(constant);
  }
  if (values) {
    return union(values.map(literal));
  }
  if (Array.isArray(type)) {
    return union(type.map((name) => definition({ ...schema, type: name })));
  }
  if (type === "array") {
    return `[${definition(items)}, "[]"]`;
  }
  if (type === "object") {
    const fields = Object.entries(properties ?? {}).map(
      ([name, value]) =>
        `${JSON.stringify(required.includes(name) ? name : `${name}?`)}: ${definition(value)}`,
    );
    // `additionalProperties: false` is not enforced: a newer server may add fields.
    if (additionalProperties) {
      fields.push(`"[string]": ${definition(additionalProperties)}`);
    }
    return `{ ${fields.join(", ")} }`;
  }
  if (PRIMITIVES[type]) {
    return PRIMITIVES[type];
  }
  throw new Error(`no decoder for the schema ${JSON.stringify(schema).slice(0, 200)}`);
};

const refsIn = (value) =>
  typeof value !== "object" || value === null
    ? []
    : Object.entries(value).flatMap(([key, child]) =>
        key === "$ref" && typeof child === "string" ? [refName(child)] : refsIn(child),
      );

// Export name and type of a route response that is not one plain `$ref`; the
// others (`null`, `string`, a download) are trivial where they are read.
const shape = (response) => {
  if (response.type === "array" && response.items.$ref) {
    const name = refName(response.items.$ref);
    return [`${name}Array`, `${name}[]`];
  }
  if (response.anyOf?.length === 2 && response.anyOf[1].type === "null") {
    const name = refName(response.anyOf[0].$ref);
    return [`${name}OrNull`, `${name} | null`];
  }
  return undefined;
};

// A decoder for every type a response reaches, named like the type.
const decoders = (doc) => {
  const responses = doc.routes.map((route) => route.response);
  const reached = new Set(refsIn(responses));
  // A Set visits what is added while it is walked.
  for (const name of reached) {
    refsIn(doc.$defs[name]).forEach((ref) => reached.add(ref));
  }
  const lines = new Map(
    Object.keys(doc.$defs)
      .filter((name) => reached.has(name))
      .map((name) => [name, [name, definition(doc.$defs[name])]]),
  );
  for (const response of responses) {
    const [name, typeName] = shape(response) ?? [];
    if (name in doc.$defs) {
      throw new Error(`${name} is already a contract type`);
    }
    if (name) {
      lines.set(name, [typeName, definition(response)]);
    }
  }
  return [...lines]
    .map(
      ([name, [typeName, source]]) =>
        `export const ${name} = /* @__PURE__ */ contract<${typeName}>(() => (${source}));\n`,
    )
    .join("");
};

const generate = async () => {
  const doc = await readContract();
  const { ref, digest } = await readPin();
  const source = TAG.test(ref) ? `release ${ref}` : `commit ${ref}`;
  const names = Object.keys(doc.$defs).toSorted();
  // Wrap every $def so each becomes an exported type.
  const wrapper = {
    title: "TenkaiHttpV1",
    type: "object",
    properties: Object.fromEntries(names.map((name) => [name, { $ref: `#/$defs/${name}` }])),
    additionalProperties: false,
    $defs: doc.$defs,
  };
  const ts = await compile(wrapper, "TenkaiHttpV1", {
    bannerComment: `// Generated from Sannrox/tenkai ${source} ${ASSET} (sha256 ${digest}, contract ${doc.$id}).\n// Do not edit: run \`pnpm api:gen\`.\nimport { contract } from "./decode";`,
    additionalProperties: false,
    declareExternallyReferenced: true,
    unreachableDefinitions: true,
    format: false,
  });
  return `${ts}\n// Response decoders: each checks the type of the same name.\n${decoders(doc)}\nexport const TENKAI_CONTRACT = ${JSON.stringify(doc.$id)};\n`;
};

const [command, arg] = process.argv.slice(2);
if (command === "sync") {
  const schema = await fetchSchema(arg ?? "");
  const digest = sha256(schema);
  await writeFile(SCHEMA, schema);
  await writeFile(PIN, `${arg} ${digest}\n`);
  await writeFile(OUT, await generate());
} else if (command === "gen") {
  await writeFile(OUT, await generate());
} else if (command === "check") {
  const { ref, digest } = await readPin();
  const actual = sha256(await readFile(SCHEMA, "utf8"));
  if (actual !== digest) {
    console.error(`${SCHEMA} has sha256 ${actual}, ${PIN} pins ${ref} at ${digest}`);
    process.exit(1);
  }
  if ((await readFile(OUT, "utf8")) !== (await generate())) {
    console.error(`${OUT} is stale; run \`pnpm api:gen\``);
    process.exit(1);
  }
} else if (command === "drift") {
  // Tenkai ships the contract as a release asset; a console pinned to an older
  // release misses fields and routes newer servers already have. A commit pin is
  // current while it descends from the latest release.
  const latest = await get(`${REPO_API}/releases/latest`, "application/vnd.github+json");
  const { tag_name: tag } = await latest.json();
  const pin = await readPin();
  const current = COMMIT.test(pin.ref)
    ? ["behind", "identical"].includes(await compare(pin.ref, tag))
    : tag === pin.ref || sha256(await download(tag, ASSET)) === pin.digest;
  if (!current) {
    console.error(`${PIN} (${pin.ref}) is behind tenkai ${tag}; run \`pnpm api:sync ${tag}\``);
    process.exit(1);
  }
} else {
  throw new Error("usage: api.mjs sync <tag|commit> | gen | check | drift");
}
