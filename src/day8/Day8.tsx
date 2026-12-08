import { Seed, PasswordStart, PasswordLength } from "./input";

export const Day8 = () => {
  let buffer = Seed;

  let steps = 1;
  while (buffer.length < PasswordStart + PasswordLength) {
    buffer += Array.from(buffer.slice(steps - 1, steps - 1 + steps))
      .reverse()
      .join("");
    steps++;
  }

  const part1 = buffer.slice(PasswordStart - 1, PasswordStart + PasswordLength - 1);

  return (
    <div>
      <h2>Day 8</h2>
      Part 1: {part1}
    </div>
  );
};
