// One line from a houseplant that has given up.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Three weeks on vacation, one ice cube before you left — I've stopped pretending that was a watering plan.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
