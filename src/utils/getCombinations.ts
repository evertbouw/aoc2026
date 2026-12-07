export const getCombinations = (arr: string[], maxLength = 3) => {
  const result: string[][] = [];

  const combine = (current: string[]) => {
    if (current.length > 0) {
      result.push(current);
    }
    if (current.length === maxLength) {
      return;
    }
    for (let i = 0; i < arr.length; i++) {
      combine([...current, arr[i]]);
    }
  };

  combine([]);
  return result;
};
