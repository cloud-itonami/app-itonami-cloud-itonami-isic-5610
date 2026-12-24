// Checks food-sources/inventory.json. No network.
//   node food-sources/check.mts            exits 1 when a rule is broken, else prints the counts
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

type Json = Record<string, unknown>;

const ITEM = ["id", "topic", "jurisdiction", "publisher", "publisherKind", "title", "officialUrl", "copyUrl", "edition",
  "editionDate", "legalForce", "terms", "storage", "fetch", "limits", "missing"];
const FETCH = ["url", "fetchedOn", "httpStatus", "finalUrl", "contentType", "bytes", "sha256"];
const LIMIT = ["country", "use", "parameter", "operator", "value", "unit", "clause", "legalForce"];
const TOPICS = ["hygiene", "nutrition", "labelling", "frying-oil", "clinical-guideline"];
const FORCES = ["law", "administrative-notice", "official-guidance", "expert-report", "society-recommendation",
  "clinical-guideline", "codex-standard", "index-page", "unknown"];
const MISSING_FIELDS = ["officialUrl", "officialText", "edition", "editionDate", "currency", "terms", "limits", "fetch"];
const DATE = /^\d{4}(-\d{2}(-\d{2})?)?$/;

const text = (v: unknown): v is string => typeof v === "string" && v.trim() !== "";
const https = (v: unknown): boolean => text(v) && URL.canParse(v) && new URL(v).protocol === "https:";
const day = (v: unknown): boolean =>
  text(v) && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v)) && new Date(v).toISOString().startsWith(v);

function keys(where: string, value: Json, allowed: string[]): string[] {
  const got = Object.keys(value);
  return [
    ...got.filter((k) => !allowed.includes(k)).map((k) => `${where}: unknown field ${k}`),
    ...allowed.filter((k) => !got.includes(k)).map((k) => `${where}: field ${k} is absent`),
  ];
}

export function problems(inventory: Json): string[] {
  const out = keys("inventory", inventory, ["schema", "note", "items"]);
  if (inventory.schema !== "food-primary-sources.v1") out.push("inventory: wrong schema");
  const items = Array.isArray(inventory.items) ? (inventory.items as Json[]) : [];
  if (items.length === 0) out.push("inventory: no items");
  const ids = new Set<unknown>();
  for (const item of items) {
    const at = String(item.id);
    out.push(...keys(at, item, ITEM));
    if (ids.has(item.id)) out.push(`${at}: id used twice`);
    ids.add(item.id);
    for (const k of ["id", "jurisdiction", "publisher", "publisherKind", "title"]) if (!text(item[k])) out.push(`${at}: ${k} is empty`);
    if (!TOPICS.includes(item.topic as string)) out.push(`${at}: unknown topic`);
    if (!FORCES.includes(item.legalForce as string)) out.push(`${at}: unknown legalForce`);
    if (item.storage !== "metadata-only") out.push(`${at}: only metadata may be stored`);

    const missing = Array.isArray(item.missing) ? (item.missing as Json[]) : [];
    for (const m of missing) {
      out.push(...keys(`${at} missing`, m, ["field", "reason"]));
      if (!MISSING_FIELDS.includes(m.field as string)) out.push(`${at}: unknown missing field ${String(m.field)}`);
      if (!text(m.reason)) out.push(`${at}: a gap has no reason`);
    }
    const explained = (field: string) => missing.some((m) => m.field === field);

    for (const k of ["officialUrl", "edition", "editionDate"]) {
      if (item[k] === null && !explained(k)) out.push(`${at}: ${k} is null without a reason`);
    }
    if (item.officialUrl !== null && !https(item.officialUrl)) out.push(`${at}: officialUrl is not https`);
    if (item.copyUrl !== null && !https(item.copyUrl)) out.push(`${at}: copyUrl is not https`);
    if (item.editionDate !== null && !(text(item.editionDate) && DATE.test(item.editionDate))) out.push(`${at}: bad editionDate`);

    const terms = (item.terms ?? {}) as Json;
    out.push(...keys(`${at} terms`, terms, ["status", "name", "url"]));
    if (!["confirmed", "restricted", "unconfirmed"].includes(terms.status as string)) out.push(`${at}: unknown terms status`);
    if (terms.status === "unconfirmed" ? !explained("terms") : !https(terms.url)) out.push(`${at}: terms need a URL, or a reason why they are unconfirmed`);

    const fetched = item.fetch as Json | null;
    if (fetched === null) {
      if (item.officialUrl !== null || item.copyUrl !== null) out.push(`${at}: has an address but was never fetched`);
    } else {
      out.push(...keys(`${at} fetch`, fetched, FETCH));
      if (fetched.url !== (item.copyUrl ?? item.officialUrl)) out.push(`${at}: fetched another address`);
      if (!day(fetched.fetchedOn)) out.push(`${at}: bad fetchedOn`);
      if (!Number.isInteger(fetched.httpStatus)) out.push(`${at}: no HTTP status`);
      if (fetched.httpStatus === 200 ? !/^[0-9a-f]{64}$/.test(String(fetched.sha256)) : fetched.sha256 !== null) out.push(`${at}: sha256 does not fit the HTTP status`);
      if (fetched.httpStatus !== 200 && !explained("officialText")) out.push(`${at}: failed fetch without a reason`);
    }

    const limits = Array.isArray(item.limits) ? (item.limits as Json[]) : [];
    if (item.topic === "frying-oil" ? limits.length === 0 && !explained("limits") : limits.length > 0) out.push(`${at}: limits do not fit the topic, or their absence has no reason`);
    for (const l of limits) {
      out.push(...keys(`${at} limit`, l, LIMIT));
      if (l.country !== item.jurisdiction) out.push(`${at}: limit of another country`);
      if (typeof l.value !== "number") out.push(`${at}: limit without a number`);
      if (!["<", "<=", ">", ">=", "sign-at", "sign-above"].includes(l.operator as string)) out.push(`${at}: unknown operator`);
      for (const k of ["use", "parameter", "unit", "clause"]) if (!text(l[k])) out.push(`${at}: limit without ${k}`);
      if (l.legalForce !== item.legalForce) out.push(`${at}: legal force of the limit and the source differ`);
      if (fetched?.httpStatus !== 200) out.push(`${at}: limit from a text that was not read`);
    }
  }
  return out;
}

const repeated = (values: unknown[]) => {
  const seen = values.filter((v) => v !== null && v !== undefined);
  return seen.length - new Set(seen).size;
};

/** What the list holds, counted from the list itself. */
export function measure(inventory: { items: Json[] }) {
  const { items } = inventory;
  const count = (f: (i: Json) => unknown) => {
    const c: Record<string, number> = {};
    for (const i of items) c[String(f(i))] = (c[String(f(i))] ?? 0) + 1;
    return c;
  };
  const gaps: Record<string, number> = {};
  for (const i of items) for (const m of i.missing as Json[]) gaps[String(m.field)] = (gaps[String(m.field)] ?? 0) + 1;
  return {
    items: items.length,
    byTopic: count((i) => i.topic),
    byTerms: count((i) => (i.terms as Json).status),
    byHttpStatus: count((i) => (i.fetch as Json | null)?.httpStatus ?? "not fetched"),
    repeatedAddress: repeated(items.map((i) => i.officialUrl)),
    repeatedSha256: repeated(items.map((i) => (i.fetch as Json | null)?.sha256)),
    itemsWithGaps: items.filter((i) => (i.missing as Json[]).length > 0).length,
    gaps,
    limits: items.reduce((n, i) => n + (i.limits as Json[]).length, 0),
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const inventory = JSON.parse(readFileSync(new URL("./inventory.json", import.meta.url), "utf8"));
  const found = problems(inventory);
  if (found.length > 0) {
    console.error(found.join("\n"));
    process.exit(1);
  }
  console.log(JSON.stringify(measure(inventory), null, 2));
}
