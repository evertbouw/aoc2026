import { add } from "./add";

export const sum = (arr: number[]) => arr.reduce(add, 0);
