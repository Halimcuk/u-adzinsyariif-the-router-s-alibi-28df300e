// The Router's Alibi: one funny line, spoken by the router itself.
// The router dropped the connection at the worst moment and owns it.
// Gate: the line must stay a single line of 1 to 140 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I dropped your ranked match on purpose. Someone had to save you from that losing streak.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
