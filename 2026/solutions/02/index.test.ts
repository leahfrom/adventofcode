import { expect, test } from "bun:test";
import { part1, part2 } from "./index.ts";

const example = (
    await Bun.file(`${import.meta.dir}/testInput.txt`).text()
).trimEnd();

const example2 = (
    await Bun.file(`${import.meta.dir}/testInput2.txt`).text()
).trimEnd();

test("part 1", () => {
    expect(part1(example)).toBe(16);
});

test("part 2", () => {
    expect(part2(example2)).toBe(32);
});
