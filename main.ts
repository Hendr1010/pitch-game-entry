import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "BAGGAGE: you work lost property for time travellers — return the wrong bag and a passenger lands in the wrong decade.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });
if (line.length < 1 || line.length > 140) {
  throw new Error("pitch line must be 1-140 characters");
}
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
