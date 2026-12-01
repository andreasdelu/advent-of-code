// https://adventofcode.com/2026/day/1

import execute from "@utils/execute";

const input = await Bun.file(new URL("./input.txt", import.meta.url))
  .text()
  .then((data) =>
    data
      .split("\n")
      .filter(Boolean)
      .map((id) => Number(id)),
  );

function partOne() {
  const values = new Map<number, number>();

  for (const id of input) {
    let val = values.get(id) ?? 0;
    val += 1;
    values.set(id, val);
  }

  const topThree = values
    .entries()
    .toArray()
    .toSorted((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map((items) => items[0]);

  const result = topThree.reduce((prev, curr) => {
    const newVal = prev == 0 ? curr : prev * curr;
    return newVal;
  }, 0);

  return result;
}

function partTwo() {
  const values = new Map<number, number>();

  for (const id of input) {
    let val = values.get(id) ?? 0;
    val += 1;
    values.set(id, val);
  }

  const lowThree = values
    .entries()
    .toArray()
    .toSorted((a, b) => a[1] - b[1])
    .slice(0, 3)
    .map((items) => items[0]);

  const result = lowThree.reduce((prev, curr) => {
    const newVal = prev == 0 ? curr : prev * curr;
    return newVal;
  }, 0);

  return result;
}

async function main() {
  execute(1, 1, partOne);
  execute(1, 1, partTwo);
}

main();
