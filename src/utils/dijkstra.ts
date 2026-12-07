export const dijkstra = (
  graph: Record<string, string[]>,
  startId: string,
): Record<string, number> => {
  const distances: Record<string, number> = {};

  for (const nodeId in graph) {
    distances[nodeId] = nodeId === startId ? 0 : Infinity;
  }

  const priorityQueue: [string, number][] = [[startId, 0]];

  while (priorityQueue.length > 0) {
    priorityQueue.sort((a, b) => a[1] - b[1]);

    const [currentNodeId, currentDistance] = priorityQueue.shift()!;

    if (currentDistance > distances[currentNodeId]) {
      continue;
    }

    for (const neighborId of graph[currentNodeId]) {
      const newDistance = currentDistance + 1;

      if (newDistance < distances[neighborId]) {
        distances[neighborId] = newDistance;
        priorityQueue.push([neighborId, newDistance]);
      }
    }
  }

  return distances;
};
