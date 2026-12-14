import { mkdirSync, writeFileSync } from "node:fs";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const message: string =
  'Boss, when you said "just one tiny change" at 6 p.m. on Friday, ' +
  "my weekend had already clocked in — nobody had told me yet.";

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, message + "\n", "utf8");
console.log(message);
console.log("Sunset Tackle entry ready.");
