// https://adventofcode.com/2026/day/3

import execute from "@utils/execute";

// Load the input file and parse it to make it easy to work with
let input = (
  await Bun.file(new URL("./input.txt", import.meta.url)).text()
).trim();

const gridRows = input.split("\n");
const gridHeight = gridRows.length;
const gridWidth = gridRows[0].length;

function getSquaresForPoint(x: number, y: number, maxX: number, maxY: number) {
  let squares = 0;

  let yDiff = 0;

  for (let y2 = y; y2 < maxY; y2++) {
    for (let x2 = x + 1; x2 < maxX; x2++) {
      const point2Value = gridRows[y2][x2];

      if (point2Value == ".") continue;

      const distance = x2 - x;

      const y3 = y2 + distance;
      const y4 = y3 - yDiff;

      if (y3 >= gridHeight) break;

      const x3 = x2 - yDiff;
      const x4 = x - yDiff;

      if (x3 < 0 || x4 < 0) break;

      const point3 = gridRows[y3]?.[x3];
      const point4 = gridRows[y4]?.[x4];

      if (!point3 || !point4) continue;
      if (point3 !== "#" || point4 !== "#") continue;

      squares += 1;
    }
    yDiff += 1;
  }

  return squares;
}

function getSquares(includeSkewed = false) {
  let squares = 0;

  for (let y = 0; y < gridHeight; y++) {
    for (let x = 0; x < gridWidth; x++) {
      const point1Value = gridRows[y][x];

      if (point1Value == ".") continue;

      const foundSquares = getSquaresForPoint(
        x,
        y,
        gridWidth,
        includeSkewed ? gridHeight : y + 1,
      );

      squares += foundSquares;
    }
  }

  return squares;
}

function partOne() {
  const squares = getSquares();

  return squares;
}

function partTwo() {
  const squares = getSquares(true);

  return squares;
}

function main() {
  execute(3, 1, partOne);
  execute(3, 2, partTwo);
}

main();
