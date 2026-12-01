const args = Bun.argv.slice(2);

function printUsage() {
  console.log("Usage: bun run index.ts <year> [day]");
  console.log("  year: The year to run (e.g., 2025)");
  console.log("  day:  Optional specific day to run (e.g., 1)");
  console.log("\nExamples:");
  console.log("  bun run index.ts 2025      # Run all days for 2025");
  console.log("  bun run index.ts 2025 1    # Run only day 1 of 2025");
  process.exit(1);
}

if (args.length === 0) {
  printUsage();
}

const year = args[0];
const day = args[1];

async function runDay(year: string, day: string) {
  const path = `./years/${year}/days/${day}/index.ts`;
  try {
    console.log(`\n🎄 Running Year ${year} - Day ${day}\n${"─".repeat(40)}`);
    await import(path);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ERR_MODULE_NOT_FOUND") {
      console.log(`⚠️  Day ${day} not found for year ${year}`);
    } else {
      throw error;
    }
  }
}

async function runYear(year: string) {
  console.log(`🎅 Advent of Code ${year}`);

  const daysPath = `./years/${year}/days`;
  const entries = await Array.fromAsync(
    new Bun.Glob("*").scan({ cwd: daysPath, onlyFiles: false }),
  );

  const days = entries
    .filter((name) => /^\d+$/.test(name))
    .sort((a, b) => Number(a) - Number(b));

  for (const d of days) {
    await runDay(year, d);
  }
}

async function main() {
  if (day) {
    await runDay(year, day);
  } else {
    await runYear(year);
  }
}

main();
