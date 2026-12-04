export function part1(input: string) {
    const pattern = "roygbv".split("");
    const program = input.trim().split("");

    let traveledDistance = 0;
    let waypoints = pattern.slice(1);

    for (const step of program) {
        while (!waypoints.includes(step)) {
            waypoints = [...waypoints, ...pattern];
        }

        const index = waypoints.indexOf(step);
        traveledDistance += index + 1;
        waypoints = waypoints.slice(index + 1);
    }

    return traveledDistance;
}

export function part2(input: string) {
    const pattern = "roygbv".split("");
    const remainingProgram = input.trim().split("");

    function getFurthestInstruction(
        waypoints: string[],
        remainingProgram: string[],
    ) {
        let bestIndex = -1;
        let biggestDistance = 0;

        remainingProgram.forEach((color, programIndex) => {
            const distance = waypoints.indexOf(color) + 1;

            if (distance > biggestDistance) {
                biggestDistance = distance;
                bestIndex = programIndex;
            }
        });

        return bestIndex;
    }

    let traveledDistance = 0;
    let waypoints = pattern.slice(1);

    while (remainingProgram.length > 0) {
        while (!pattern.every((color) => waypoints.includes(color))) {
            waypoints = [...waypoints, ...pattern];
        }

        const instructionIndex = getFurthestInstruction(
            waypoints,
            remainingProgram,
        );
        const step = remainingProgram[instructionIndex]!;
        const index = waypoints.indexOf(step);

        traveledDistance += index + 1;
        waypoints = waypoints.slice(index + 1);
        remainingProgram.splice(instructionIndex, 1);
    }

    return traveledDistance;
}
