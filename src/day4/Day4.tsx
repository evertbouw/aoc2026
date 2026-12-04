import { chunkString } from "../utils/chunkString";
import { NewLine } from "../utils/NewLine";
import { rotateArray } from "../utils/rotateArray";
import input from "./input.txt?raw";

const isSingleInstruction = (sequence: unknown[]) => {
  const instructions = new Set(sequence);
  instructions.delete(undefined);
  instructions.delete("?");
  return instructions.size < 2;
};

const getNumberOfInstructions = (barcode: string) => {
  for (let i = 1; i < barcode.length; i++) {
    const parts = chunkString(barcode, i);
    const cols = rotateArray(parts as any);

    if (cols.every(isSingleInstruction)) {
      return i;
    }
  }
  return barcode.length;
};

export const Day4 = () => {
  const barcodes = input.split(NewLine);

  const part1 = barcodes.reduce((acc, cur) => acc + getNumberOfInstructions(cur), 0);

  const part2 = getNumberOfInstructions(barcodes.join(""));

  return (
    <div>
      <h2>Day 4</h2>
      part 1: {part1}
      <br />
      part 2: {part2}
    </div>
  );
};
