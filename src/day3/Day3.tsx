import { NewLine } from "../utils/NewLine";
import input from "./input.txt?raw";

export const Day3 = () => {
  const grid = input.split(NewLine).map((line) => line.split(""));

  let part1 = 0;
  for (let x = 0; x + 1 < grid.length; x++) {
    for (let y = 0; y < grid[x].length; y++) {
      if (grid[x][y] === "#") {
        for (let delta = 1; y + delta < grid[x].length && x + delta < grid.length; delta++) {
          if (
            grid[x][y + delta] === "#" &&
            grid[x + delta]?.[y] === "#" &&
            grid[x + delta]?.[y + delta] === "#"
          ) {
            part1 += 1;
          }
        }
      }
    }
  }

  let part2 = 0;
  for (let x = 0; x + 1 < grid.length; x++) {
    for (let y = 0; y < grid[x].length; y++) {
      if (grid[x][y] === "#") {
        for (let deltaX = 0; x + deltaX + 1 < grid.length; deltaX++) {
          for (let deltaY = 1; y + deltaY < grid[x].length; deltaY++) {
            if (
              grid[x + deltaX][y + deltaY] === "#" &&
              grid[x + deltaY]?.[y - deltaX] === "#" &&
              grid[x + deltaX + deltaY]?.[y + deltaY - deltaX] === "#"
            ) {
              part2 += 1;
            }
          }
        }
      }
    }
  }

  return (
    <div>
      <h2>Day 3</h2>
      part 1: {part1}
      <br />
      part 2: {part2}
    </div>
  );
};
