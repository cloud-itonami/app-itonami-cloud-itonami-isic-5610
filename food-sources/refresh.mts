// Fetches every address in inventory.json once, one after the other, and writes back only the
// date, HTTP result, size and sha256. The body is hashed in memory and never stored.
//   node food-sources/refresh.mts 2026-12-25
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";

const fetchedOn = process.argv[2] ?? "";
if (!/^\d{4}-\d{2}-\d{2}$/.test(fetchedOn)) throw new Error("give the date of the run as YYYY-MM-DD");

const file = new URL("./inventory.json", import.meta.url);
const inventory = JSON.parse(readFileSync(file, "utf8"));
for (const item of inventory.items) {
  const url: string | null = item.copyUrl ?? item.officialUrl;
  if (url === null) continue;
  try {
    const response = await fetch(url, {
      headers: { "user-agent": "Mozilla/5.0 (compatible; food-source-inventory)" },
      signal: AbortSignal.timeout(90_000),
    });
    const body = Buffer.from(await response.arrayBuffer());
    const before = item.fetch?.sha256 ?? null;
    const sha256 = response.status === 200 ? createHash("sha256").update(body).digest("hex") : null;
    item.fetch = {
      url, fetchedOn, httpStatus: response.status, finalUrl: response.url,
      contentType: response.headers.get("content-type"), bytes: body.length, sha256,
    };
    console.log(item.id, response.status, body.length, before === null ? "first fetch" : before === sha256 ? "same" : "CHANGED");
  } catch (error) {
    // The earlier result stays, so its date shows how old it is.
    console.log(item.id, "FAILED", error instanceof Error ? error.message : error);
  }
}
writeFileSync(file, `${JSON.stringify(inventory, null, 1)}\n`);
