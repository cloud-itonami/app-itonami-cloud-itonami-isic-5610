import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { measure, problems } from "./check.mts";

const load = () => JSON.parse(readFileSync(new URL("./inventory.json", import.meta.url), "utf8"));
const byId = (inventory: any, id: string) => inventory.items.find((i: any) => i.id === id);

test("the committed list passes", () => assert.deepEqual(problems(load()), []));

test("each country keeps its own limit", () => {
  const polar = load().items.flatMap((i: any) => i.limits).filter((l: any) => l.parameter === "polar-compounds");
  assert.deepEqual(
    Object.fromEntries(polar.map((l: any) => [l.country, `${l.operator} ${l.value} ${l.unit} ${l.legalForce}`])),
    {
      BE: "<= 25 g/100 g law", FR: "<= 25 % law", ES: "< 25 % law", PT: "<= 25 % law", CH: "<= 27 % law",
      AT: "sign-at 27 % official-guidance",
    },
  );
});

const broken: [string, RegExp, (inventory: any) => void][] = [
  ["the text of a source", /unknown field body/, (d) => { byId(d, "jp-jsge-fd-2021").body = "text"; }],
  ["a storage class other than metadata", /only metadata/, (d) => { d.items[0].storage = "full-text"; }],
  ["a common threshold", /unknown field commonThreshold/, (d) => { d.commonThreshold = 25; }],
  ["a limit without a unit", /limit without unit/, (d) => { byId(d, "fr-fats-2008").limits[0].unit = ""; }],
  ["a limit moved to another country", /another country/, (d) => { byId(d, "fr-fats-2008").limits[0].country = "DE"; }],
  ["guidance passed off as law", /legal force/, (d) => { byId(d, "at-codex-b30").limits[0].legalForce = "law"; }],
  ["a limit from a text nobody read", /not read/, (d) => { Object.assign(byId(d, "ch-plant-foods-vlph").fetch, { httpStatus: 403, sha256: null }); }],
  ["an unknown edition without a reason", /edition is null/, (d) => { byId(d, "jp-label-index").missing = []; }],
  ["unconfirmed terms without a reason", /terms need/, (d) => { byId(d, "pt-frying-1995").missing = []; }],
  ["confirmed terms without the page that states them", /terms need/, (d) => { byId(d, "jp-label-standard").terms.url = null; }],
  ["an id used twice", /used twice/, (d) => { d.items.push(structuredClone(d.items[0])); }],
  ["a sha256 for a failed fetch", /sha256 does not fit/, (d) => { byId(d, "efsa-acrylamide-2015").fetch.sha256 = "0".repeat(64); }],
  ["an impossible date", /bad fetchedOn/, (d) => { d.items[0].fetch.fetchedOn = "2026-02-31"; }],
  ["an empty list", /no items/, (d) => { d.items = []; }],
];
for (const [name, expected, breakIt] of broken) {
  test(`rejects ${name}`, () => {
    const inventory = load();
    breakIt(inventory);
    assert.match(problems(inventory).join("\n"), expected);
  });
}

test("a repeated address is counted", () => {
  const inventory = load();
  const before = measure(inventory).repeatedAddress;
  inventory.items.push(structuredClone(inventory.items[0]));
  assert.equal(measure(inventory).repeatedAddress, before + 1);
});
