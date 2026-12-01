// https://adventofcode.com/2026/day/1

import execute from "@utils/execute";

// Load the input file and parse it to make it easy to work with
const input = await Bun.file(new URL("./input.txt", import.meta.url))
  .text()
  .then((data) =>
    data
      .split("\n")
      .filter(Boolean)
      .map((id) => Number(id)),
  );

function partOne() {
  const countMap = new Map<number, number>();

  for (const id of input) {
    const count = (countMap.get(id) ?? 0) + 1;
    countMap.set(id, count);
  }

  const result = [...countMap]
    .toSorted((a, b) => b[1] - a[1])
    .slice(0, 3)
    .reduce((prev, curr) => prev * curr[0], 1);

  return result;
}

function partTwo() {
  const countMap = new Map<number, number>();

  for (const id of input) {
    const count = (countMap.get(id) ?? 0) + 1;
    countMap.set(id, count);
  }

  const result = [...countMap]
    .toSorted((a, b) => a[1] - b[1])
    .slice(0, 3)
    .reduce((prev, curr) => prev * curr[0], 1);

  return result;
}

async function main() {
  execute(1, 1, partOne);
  execute(1, 2, partTwo);
}

main();
