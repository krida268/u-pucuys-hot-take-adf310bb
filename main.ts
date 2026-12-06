import { mkdirSync as mkDirLoan, writeFileSync as wrFileLoan } from "node:fs";

const loanLine =
  "AI coding agents are payday loans for software: you ship in 10 minutes and repay with interest at 3 a.m. for 3 years.";

const loanOutDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkDirLoan(loanOutDir, { recursive: true });
wrFileLoan(`${loanOutDir}/entry.txt`, `${loanLine}\n`, "utf8");
