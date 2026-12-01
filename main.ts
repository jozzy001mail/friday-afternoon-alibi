import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The Friday Afternoon Alibi — one line, one laugh.
const ENTRY =
  "Log entry 16:52 Friday: I deleted the production database. Recovery ETA Monday — even the backups have clocked out for the weekend.";

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
