export interface Edge {
  u: string;
  v: string;
}

export interface SearchResult {
  path: string[] | null;
  length: number;
  explored: number;
}

export interface ComparisonResults {
  start: string;
  goal: string;
  bfs: SearchResult;
  dfs: SearchResult;
}

export interface GraphData {
  nodes: string[];
  edges: Edge[];
}
