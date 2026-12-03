import { countStrings } from "../utils/countStrings";
import { NewLine } from "../utils/NewLine";
import { product } from "../utils/product";
import input from "./input.txt?raw";

export const Day1 = () => {
  const list = input.split(NewLine);

  const counts = countStrings(list);

  const sorted = Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .map(([key]) => Number(key));

  const top3 = sorted.slice(0, 3);

  const bottom3 = sorted.slice(-3);

  const part1 = product(top3);

  const part2 = product(bottom3);

  return (
    <div>
      <h2>Day 1</h2>
      part 1: {part1}
      <br />
      part 2: {part2}
    </div>
  );
};
