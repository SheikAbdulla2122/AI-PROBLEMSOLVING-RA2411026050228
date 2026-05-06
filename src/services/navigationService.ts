import { Edge, SearchResult, ComparisonResults } from '../types';

export class Graph {
  adjList: Map<string, string[]> = new Map();

  constructor(edges: Edge[]) {
    edges.forEach(({ u, v }) => {
      this.addEdge(u, v);
    });
  }

  addEdge(u: string, v: string) {
    if (!this.adjList.has(u)) this.adjList.set(u, []);
    if (!this.adjList.has(v)) this.adjList.set(v, []);

    const uList = this.adjList.get(u)!;
    const vList = this.adjList.get(v)!;

    if (!uList.includes(v)) uList.push(v);
    if (!vList.includes(u)) vList.push(u);
  }

  getNeighbors(node: string): string[] {
    return this.adjList.get(node) || [];
  }

  hasNode(node: string): boolean {
    return this.adjList.has(node);
  }

  getNodes(): string[] {
    return Array.from(this.adjList.keys());
  }
}

export const runBFS = (graph: Graph, start: string, goal: string): SearchResult => {
  if (!graph.hasNode(start) || !graph.hasNode(goal)) return { path: null, length: 0, explored: 0 };

  const queue: [string, string[]][] = [[start, [start]]];
  const visited = new Set<string>([start]);
  let exploredCount = 0;

  while (queue.length > 0) {
    const [current, path] = queue.shift()!;
    exploredCount++;

    if (current === goal) return { path, length: path.length, explored: exploredCount };

    for (const neighbor of graph.getNeighbors(current)) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push([neighbor, [...path, neighbor]]);
      }
    }
  }

  return { path: null, length: 0, explored: exploredCount };
};

export const runDFS = (graph: Graph, start: string, goal: string): SearchResult => {
  if (!graph.hasNode(start) || !graph.hasNode(goal)) return { path: null, length: 0, explored: 0 };

  const stack: [string, string[]][] = [[start, [start]]];
  const visited = new Set<string>([start]);
  let exploredCount = 0;

  while (stack.length > 0) {
    const [current, path] = stack.pop()!;
    exploredCount++;

    if (current === goal) return { path, length: path.length, explored: exploredCount };

    // Reverse for consistent exploration feel with the Python version
    const neighbors = [...graph.getNeighbors(current)].reverse();
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        stack.push([neighbor, [...path, neighbor]]);
      }
    }
  }

  return { path: null, length: 0, explored: exploredCount };
};

export const compareAlgorithms = (edges: Edge[], start: string, goal: string): ComparisonResults => {
  const graph = new Graph(edges);
  const bfs = runBFS(graph, start, goal);
  const dfs = runDFS(graph, start, goal);

  return {
    start,
    goal,
    bfs,
    dfs
  };
};
