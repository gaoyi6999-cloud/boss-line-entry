import { mkdirSync, writeFileSync } from "node:fs";
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, "Boss, when you said \"just one tiny change\" at 6 p.m. on Friday, my weekend had already clocked in — nobody had told me yet.");
