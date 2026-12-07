import { getCombinations } from "../utils/getCombinations";
import { sum } from "../utils/sum";
import { unique } from "../utils/unique";
import input from "./input.txt?raw";

const pressButton = (input: string, button: string) => {
  if (button.startsWith("*")) return `${Number(input) * Number(button.slice(1))}`;
  if (button.startsWith("/")) return `${Math.floor(Number(input) / Number(button.slice(1)))}`;
  if (button === "oct") return `${Number(input).toString(8)}`;
  if (button === "bksp") return input.slice(0, -1) || "0";
  if (button.slice(1, 3) === "->") {
    const [from, to] = button.split("->");
    return input.replaceAll(from, to);
  }
  if (input === "0") return button;
  return `${input}${button}`;
};

const pressButtonMaybe = (input: string, button: string) => {
  const result = pressButton(input, button);
  return result.length > 4 ? input : result;
};

export const Day5 = () => {
  const buttons = input.slice(1, -1).split("] [");

  const combinations = getCombinations(buttons, 3);

  const results = combinations.map((combination) => combination.reduce(pressButton, "0"));

  const part1 = sum(unique(results).map(Number));

  const numbersReached = new Set("0");

  const loop = (value: string) => {
    const newValues = buttons
      .map((button) => pressButtonMaybe(value, button))
      .filter((number) => !numbersReached.has(number));

    newValues.forEach((value) => numbersReached.add(value));

    newValues.forEach(loop);
  };

  loop("0");

  const part2 = sum(Array.from(numbersReached).map(Number));

  return (
    <div>
      <h2>Day 5</h2>
      Part 1: {part1}
      <br />
      Part 2: {part2}
    </div>
  );
};
