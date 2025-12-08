// https://adventofcode.com/2025/day/1

const input = await Bun.file(new URL("./input.txt", import.meta.url))
	.text()
	.then((data) => data.split("\n"))
	.then((arr) =>
		arr.map((value) => {
			if (value[0] === "L") {
				return Number(`-${value.slice(1)}`);
			} else {
				return Number(value.slice(1));
			}
		})
	);

const MIN_VALUE = 0;
const MAX_VALUE = 100;
const STARTING_VALUE = 50;

function partOne() {
	let currentValue = STARTING_VALUE;

	let password = 0;

	for (const rotation of input) {
		currentValue += rotation;

		while (currentValue < MIN_VALUE || currentValue >= MAX_VALUE) {
			if (currentValue < MIN_VALUE) {
				currentValue += MAX_VALUE;
			}

			if (currentValue >= MAX_VALUE) {
				currentValue %= MAX_VALUE;
			}
		}

		if (currentValue === 0) password++;
	}

	return password;
}

function partTwo() {
	let currentValue = STARTING_VALUE;

	let password = 0;

	for (const rotation of input) {
		let toAdd = 0;
		const oldValue = currentValue;
		const passes = Math.floor(Math.abs(rotation) / MAX_VALUE);

		toAdd += passes;

		const remainder = rotation % MAX_VALUE;

		currentValue += remainder;

		if (
			oldValue > 0 &&
			(currentValue < MIN_VALUE || currentValue > MAX_VALUE)
		) {
			toAdd++;
		}

		while (currentValue < MIN_VALUE || currentValue >= MAX_VALUE) {
			if (currentValue < MIN_VALUE) currentValue += MAX_VALUE;
			if (currentValue >= MAX_VALUE) currentValue %= MAX_VALUE;
		}

		if (currentValue === MIN_VALUE) toAdd++;

		password += toAdd;
	}

	return password;
}

async function main() {
	const partOneResult = partOne();
	console.log("Day 1 | Part 1 - Result:", partOneResult);

	const partTwoResult = partTwo();
	console.log("Day 1 | Part 2 - Result:", partTwoResult);
}

main();
