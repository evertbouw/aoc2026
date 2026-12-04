export const rotateArray = <Arr extends unknown[][]>(arr: Arr) => {
  const rotated = [] as unknown as Arr;
  for (let cols = 0; cols < arr[0].length; cols++) {
    rotated[cols] = [];
    for (let rows = 0; rows < arr.length; rows++) {
      rotated[cols][rows] = arr[arr.length - 1 - rows][cols];
    }
  }
  return rotated;
};
