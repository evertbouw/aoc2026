export const chunkString = (str: string, n: number) => {
  const chunks = [];
  for (let i = 0; i < str.length; i += n) {
    chunks.push(str.slice(i, i + n));
  }
  return chunks;
};
