import { mkdirSync, writeFileSync } from "node:fs";

const line: string =
  'Boss, when you said "just one tiny change" at 6 p.m. on Friday, my weekend had already clocked in — nobody had told me yet.';

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
