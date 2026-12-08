import { Seed, PasswordStart, PasswordLength } from "./input";

export const Day8 = () => {
  let buffer = Seed;

  for (let steps = 1; buffer.length < PasswordStart + PasswordLength; steps++) {
    buffer += Array.from(buffer.slice(steps - 1, steps - 1 + steps))
      .reverse()
      .join("");
  }

  const part1 = buffer.slice(PasswordStart - 1, PasswordStart + PasswordLength - 1);

  return (
    <div>
      <h2>Day 8</h2>
      Part 1: {part1}
    </div>
  );
};
