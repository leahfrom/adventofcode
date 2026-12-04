// bun run day <day> [part]
const [day, part] = Bun.argv.slice(2);
if (!day) throw new Error("Usage: bun run day <day> [part]");

const dir = `${import.meta.dir}/solutions/${day.padStart(2, "0")}`;
const solution = await import(`${dir}/index.ts`);
const input = (await Bun.file(`${dir}/puzzleInput.txt`).text()).trimEnd();

for (const p of part ? [part] : ["1", "2"]) {
    const solve = solution[`part${p}`];
    const start = Bun.nanoseconds();
    const result = solve(input);
    const ms = (Bun.nanoseconds() - start) / 1e6;
    console.log(`Part ${p}: ${result}  (${ms.toFixed(2)} ms)`);
}
