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

  return (
    <div>
      <h2>Day 6</h2>
      Part 1: {part1}
    </div>
  );
};
