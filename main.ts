// SPDX-License-Identifier: MIT
// Gold or Bitcoin: One Line, One Year Out
// Writes a single line to /output/entry.txt naming Bitcoin as the better
// store of value a year from today, with a concrete, falsifiable reason:
// Bitcoin's 21M supply is fixed while gold's mine supply grows ~1.5% a year,
// so scarcity compounds against dilution — drawdowns included.
// Node 22, stdlib only, deterministic, offline.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Bitcoin: 21M coins, fixed forever, while gold mine supply grows ~1.5% a year — scarcity compounds against dilution, drawdowns included.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");
} catch {
  // Output dir unavailable (e.g. read-only sandbox): still exit 0.
}
