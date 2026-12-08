import { Day1 } from "./day1/Day1";
import { Day2 } from "./day2/Day2";
import { Day3 } from "./day3/Day3";
import { Day4 } from "./day4/Day4";
import { Day5 } from "./day5/Day5";
import { Day6 } from "./day6/Day6";
// import { Day7 } from "./day7/Day7";
import { Day8 } from "./day8/Day8";

export const App = () => {
  return (
    <div>
      <h1>Advent of Code</h1>

      <Day1 />
      <Day2 />
      <Day3 />
      <Day4 />
      <Day5 />
      <Day6 />
      {/* <Day7 /> */}
      <Day8 />
    </div>
  );
};
