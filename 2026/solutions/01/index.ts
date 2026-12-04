const parse = (input: string) => input.split("\n").map(Number);

export function part1(input: string) {
    const numbers = parse(input);
    const occurrence: { [index: number]: number } = {};

    numbers.forEach((num) => {
        occurrence[num] = occurrence[num] ? occurrence[num] + 1 : 1;
    });

    const maxValues = Object.entries(occurrence)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3);

    return maxValues.map(([value]) => Number(value)).reduce((a, b) => a * b, 1);
}

export function part2(input: string) {
    const numbers = parse(input);
    const occurrence: { [index: number]: number } = {};

    numbers.forEach((num) => {
        occurrence[num] = occurrence[num] ? occurrence[num] + 1 : 1;
    });

    const minValues = Object.entries(occurrence)
        .sort((a, b) => a[1] - b[1])
        .slice(0, 3);

    return minValues.map(([value]) => Number(value)).reduce((a, b) => a * b, 1);
}
