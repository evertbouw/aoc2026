import { getCombinations } from "../utils/getCombinations";
import input from "./input.txt?raw";

const pressButton = (input: string, button: string) => {
  if (button.startsWith("*")) return `${Number(input) * Number(button.slice(1))}`;
  if (button.startsWith("/")) return `${Math.floor(Number(input) / Number(button.slice(1)))}`;
  if (button === "oct") return `${Number(input).toString(8)}`;
  if (button === "bksp") return input.slice(0, -1);
  if (button.slice(1, 3) === "->") {
    const [from, to] = button.split("->");
    return input.replaceAll(from, to);
  }
  if (input === "0") return button;
  return `${input}${button}`;
};

export const Day5 = () => {
  const buttons = input.slice(1, -1).split("] [");

  const combinations = getCombinations(buttons, 3);

  const results = combinations.map((combination) => combination.reduce(pressButton, "0"));

  const part1 = Array.from(new Set(results)).reduce((acc, cur) => acc + Number(cur), 0);

  return (
    <div>
      <h2>Day 5</h2>
      Part 1: {part1}
    </div>
  );
};
