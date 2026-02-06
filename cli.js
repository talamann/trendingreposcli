#!/usr/bin/env node

import { getTopRepos } from "./server.js";

const args = process.argv.slice(2);

const DEFAULT_DURATION = "week";
const DEFAULT_LIMIT = 10;

let duration = DEFAULT_DURATION;
let limit = DEFAULT_LIMIT;

const allowed = new Set(["--duration", "--limit"]);

for (let i = 0; i < args.length; i++) {
  const arg = args[i];

  if (!arg.startsWith("--")) {
    console.error(`Unexpected argument: ${arg}`);
    process.exit(1);
  }

  if (!allowed.has(arg)) {
    console.error(`Invalid flag: ${arg}`);
    console.error("Allowed flags: --duration, --limit");
    process.exit(1);
  }

  const value = args[i + 1];
  if (!value || value.startsWith("--")) {
    console.error(`Missing value for ${arg}`);
    process.exit(1);
  }

  if (arg === "--limit") {
    const parsed = Number(value);

    if (!Number.isInteger(parsed)) {
      console.error("--limit must be an integer");
      process.exit(1);
    }

    if (parsed < 1 || parsed > 50) {
      console.error("--limit must be between 1 and 50");
      process.exit(1);
    }

    limit = parsed;
  }

  if (arg === "--duration") {
    const normalized = value.toLowerCase();
    const validDurations = new Set(["day", "week", "month", "year"]);

    if (!validDurations.has(normalized)) {
      console.error(
        "--duration must be one of: day, week, month, year"
      );
      process.exit(1);
    }

    duration = normalized;
  }

  i++; // skip value
}
await getTopRepos(duration,limit).then((result) => console.log(result));



