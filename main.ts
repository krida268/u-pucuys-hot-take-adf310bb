import { mkdirSync, writeFileSync } from "node:fs";

const testimonyLine =
  "The agent writes the code and the tests, so the suite stopped testing and started testifying.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, testimonyLine);
