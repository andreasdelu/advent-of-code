// https://adventofcode.com/2025/day/2

const INPUT_URL = "./input.txt";

const input: Array<[number, number]> = await Bun.file(
	new URL(INPUT_URL, import.meta.url)
)
	.text()
	.then((data) =>
		data
			.split(",")
			.map(
				(str) =>
					str.split("-").map((num) => Number(num)) as [number, number]
			)
	);

function partOne() {
	let total = 0;

	for (const range of input) {
		const rangeStart = range[0];
		const rangeEnd = range[1];

		const matches = [];
		for (let i = rangeStart; i <= rangeEnd; i++) {
			const intStr = i.toString();
			const intStrLength = intStr.length;
			if (intStrLength % 2 !== 0) continue;
			const halfLength = intStrLength / 2;
			const leftSide = intStr.slice(0, halfLength);
			const rightSide = intStr.slice(halfLength);

			if (leftSide === rightSide) matches.push(i);
		}

		const sum = matches.reduce((prev, num) => prev + num, 0);

		total += sum;
	}

	return total;
}

function partTwo() {
	let total = 0;

	const isNumberMadeOfSameDigits = (num: number) => {
		const numStr = num.toString();
		for (let i = 0; i < numStr.length - 1; i++) {
			if (numStr[i] === numStr[i + 1]) continue;
			return false;
		}
		return true;
	};

	const checkNumber = (num: number, divisor: number) => {
		const intStr = num.toString();
		const intStrLength = intStr.length;

		const halfLength = intStrLength / divisor;
		const leftSide = intStr.slice(0, halfLength);
		const rightSide = intStr.slice(halfLength);

		if (leftSide === rightSide) {
			return num;
		}

		if (intStrLength < 3) return;

		const fractionLength = intStrLength / halfLength;
		const checkSet = new Set();
		for (let i = 0; i < intStrLength; i += fractionLength) {
			const part = intStr.slice(i, i + fractionLength);
			checkSet.add(part);
		}

		if (checkSet.size === 1) return num;
	};

	for (const range of input) {
		const rangeStart = range[0];
		const rangeEnd = range[1];

		const matches = [];
		for (let i = rangeStart; i <= rangeEnd; i++) {
			const intStr = i.toString();
			const intStrLength = intStr.length;
			if (intStrLength === 1) continue;
			if (intStrLength % 2 !== 0) {
				if (isNumberMadeOfSameDigits(i)) {
					matches.push(i);
					continue;
				}

				if (intStrLength === 3) continue;

				const num = checkNumber(i, 3);

				if (num) matches.push(num);
			} else {
				const num = checkNumber(i, 2);

				if (num) matches.push(num);
			}
		}

		const sum = matches.reduce((prev, num) => prev + num, 0);

		total += sum;
	}

	return total;
}

function main() {
	console.log("Day 2 | Part 1 - Result:", partOne());
	console.log("Day 2 | Part 2 - Result:", partTwo());
}

main();
