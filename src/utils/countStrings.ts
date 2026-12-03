import { arrToMap } from "./arrToMap";

export const countStrings = (arr: string[]) =>
  arrToMap<string, number>(arr, (_, key, { [key]: cur = 0 }) => cur + 1);
