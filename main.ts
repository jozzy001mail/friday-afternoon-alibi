import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Entry: a Friday 16:52 log line blaming the weekend for a deleted prod DB — the alibi is that even the backups clocked out.
const ENTRY =
  "Log entry 16:52 Friday: I deleted the production database. Recovery ETA Monday — even the backups have clocked out for the weekend.";

// Gate: the entry must be 1–160 characters; fail loudly instead of writing an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error(`Entry length ${ENTRY.length} is outside the 1–160 character gate.`);
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
