import input from "./input.txt?raw";
import { NewLine } from "../utils/NewLine";
import { dijkstra } from "../utils/dijkstra";

export const Day6 = () => {
  const nodes: Record<string, string[]> = {};

  input.split(NewLine).forEach((line) => {
    const [nodeId, list] = line.split("-");
    const connections = list.split(",");
    nodes[nodeId] = (nodes[nodeId] ??= []).concat(connections);
    connections.forEach((connection) => {
      (nodes[connection] ??= []).push(nodeId);
    });
  });

  const corners = Object.entries(nodes)
    .filter(([, connections]) => connections.length === 2)
    .map(([nodeId]) => nodeId);

  const distances = corners.map((corner) => dijkstra(nodes, corner));

  const part1 = Object.keys(nodes).find(
    (node) =>
      distances[0][node] === distances[1][node] &&
      distances[1][node] === distances[2][node] &&
      distances[2][node] === distances[3][node],
  );

  const edges = Object.entries(nodes)
    .filter(([, connections]) => connections.length < 4)
    .map(([nodeId]) => nodeId);

  const length = Math.sqrt(Object.keys(nodes).length);
  const grid: string[][] = Array.from({ length }, () => Array.from({ length }, () => ""));
  const visited = new Set();
  const coords: Record<string, [number, number]> = {};

  for (let x = 0; x < length; x += 1) {
    for (let y = 0; y < length; y += 1) {
      if (x === 0 && y === 0) {
        const topLeft = corners[0];
        grid[x][y] = topLeft;
        coords[topLeft] = [x, y];
        visited.add(topLeft);
        continue;
      }
      if (x === 0) {
        const left = nodes[grid[x][y - 1]];
        const found = left.find((id) => !visited.has(id) && edges.includes(id))!;
        grid[x][y] = found;
        coords[found] = [x, y];
        visited.add(found);
        continue;
      }
      if (y === 0) {
        const found = nodes[grid[x - 1][y]].find((id) => !visited.has(id))!;
        grid[x][y] = found;
        coords[found] = [x, y];
        visited.add(found);
        continue;
      }
      const top = nodes[grid[x - 1][y]];
      const left = nodes[grid[x][y - 1]];
      const found = top.find((id) => !visited.has(id) && left.includes(id))!;
      grid[x][y] = found;
      coords[found] = [x, y];
      visited.add(found);
    }
  }

  const [x, y] = coords["1"];
  const [a, b] = coords["2026"];

  const part2 = `${a + (47 - x)},${b + (30 - y)}`;

  return (
    <div>
      <h2>Day 6</h2>
      Part 1: {part1}
      <br />
      Part 2: {part2}
    </div>
  );
};
