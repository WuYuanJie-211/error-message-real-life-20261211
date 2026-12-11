import { mkdirSync, writeFileSync, chmodSync, readFileSync, statSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "ERR_409_FRIDGE_STARE: Request timed out after four minutes facing the open refrigerator, still waiting for new food to render.";

const words = entry.trim().split(/\s+/).length;
if (entry.length < 1 || entry.length > 180 || words > 25) {
  throw new Error(`entry gate failed: ${entry.length} chars, ${words} words`);
}

const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry + "\n", "utf8");
chmodSync(outPath, 0o644);

if (readFileSync(outPath, "utf8") !== entry + "\n") {
  throw new Error("output read-back mismatch");
}
if ((statSync(outPath).mode & 0o777) !== 0o644) {
  throw new Error("output mode is not 0644");
}
