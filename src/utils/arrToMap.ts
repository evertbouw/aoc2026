export const arrToMap = <In, Out>(
  arr: In[],
  valueSelector: (
    value: In,
    key: string,
    acc: Record<string, Out>,
    index: number,
    array: In[],
  ) => Out,
  keySelector: (value: In, acc: Record<string, Out>, index: number, array: In[]) => string = String,
) =>
  arr.reduce(
    (acc, cur, index, array) => {
      const key = keySelector(cur, acc, index, array);
      const value = valueSelector(cur, key, acc, index, array);
      acc[key] = value;
      return acc;
    },
    {} as Record<string, Out>,
  );
