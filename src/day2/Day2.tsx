import input from "./input.txt?raw";

const colors = ["r", "o", "y", "g", "b", "v"];

const calculateDistance = (program: string[]) =>
  program.reduce((acc, cur) => {
    const position = acc % colors.length;

    const next = colors.indexOf(cur);

    let travel = next - position;

    if (travel <= 0) {
      travel += colors.length;
    }

    return acc + travel;
  }, 0);

export const Day2 = () => {
  const program = input.split("");

  const part1 = calculateDistance(program);

  program.sort(
    (a, b) => (colors.indexOf(b) || colors.length) - (colors.indexOf(a) || colors.length),
  );

  const part2 = calculateDistance(program);

  return (
    <div>
      <h2>Day 2</h2>
      part 1: {part1}
      <br />
      part 2: {part2}
    </div>
  );
};
