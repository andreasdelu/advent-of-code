// https://adventofcode.com/2026/day/1

import execute from "@utils/execute";

// Load the input file and parse it to make it easy to work with
const input = await Bun.file(new URL("./input.txt", import.meta.url))
  .text()
  .then((data) =>
    data
      .split("\n")
      .filter(Boolean) // Filter out empty values
      .map((id) => Number(id)),
  );

function partOne() {
  const values = new Map<number, number>();

  for (const id of input) {
    let val = (values.get(id) ?? 0) + 1;
    values.set(id, val);
  }

  const result = [...values]
    .toSorted((a, b) => b[1] - a[1])
    .slice(0, 3)
    .reduce((prev, curr) => prev * curr[0], 1);

  return result;
}

function partTwo() {
  const values = new Map<number, number>();

  for (const id of input) {
    let val = (values.get(id) ?? 0) + 1;
    values.set(id, val);
  }

  const result = [...values]
    .toSorted((a, b) => a[1] - b[1])
    .slice(0, 3)
    .reduce((prev, curr) => prev * curr[0], 1);

  return result;
}

async function main() {
  execute(1, 1, partOne);
  execute(1, 1, partTwo);
}

main();
