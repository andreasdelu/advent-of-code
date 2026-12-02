// https://adventofcode.com/2026/day/2

import execute from "@utils/execute";

// Load the input file and parse it to make it easy to work with
let input = (
  await Bun.file(new URL("./input.txt", import.meta.url)).text()
).trim();

const patternBase = "roygbv";
const furthestPatternBase = patternBase
  .split("")
  .slice(1, patternBase.length)
  .toReversed()
  .toSpliced(0, 0, patternBase[0])
  .join(""); // Gives: rvbgyo - could've hardcoded this, but that's boring hehe

function calculateDistanceBetweenChars(start: string, end: string) {
  const startIndex = patternBase.indexOf(start);
  const endIndex = patternBase.indexOf(end);

  if (startIndex == endIndex) return patternBase.length;

  if (startIndex > endIndex)
    return endIndex + (patternBase.length - startIndex);

  return endIndex - startIndex;
}

function calculateDistancesForInput(input: string) {
  let distance = 0;
  let prevChar = patternBase[0];

  for (const char of input) {
    distance += calculateDistanceBetweenChars(prevChar, char);

    prevChar = char;
  }

  return distance;
}

function partOne() {
  const distance = calculateDistancesForInput(input);

  return distance;
}

function partTwo() {
  const sortedInput = input
    .split("")
    .toSorted((a, b) => {
      const aIndex = furthestPatternBase.indexOf(a);
      const bIndex = furthestPatternBase.indexOf(b);
      return aIndex - bIndex;
    })
    .join("");

  const distance = calculateDistancesForInput(sortedInput);

  return distance;
}

async function main() {
  execute(2, 1, partOne);
  execute(2, 2, partTwo);
}

main();
