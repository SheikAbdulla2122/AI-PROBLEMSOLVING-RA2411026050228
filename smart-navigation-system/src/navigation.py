from src.graph import UndirectedGraph
from src.bfs import BFS
from src.dfs import DFS

class NavigationSystem:
    """
    Orchestrates the navigation process by managing the graph and search algorithms.
    """
    def __init__(self, edges):
        self.graph = UndirectedGraph()
        for u, v in edges:
            self.graph.add_edge(u, v)

    def compare_algorithms(self, start, goal):
        """
        Runs both BFS and DFS and returns the results for comparison.
        """
        bfs_path, bfs_explored = BFS.find_path(self.graph, start, goal)
        dfs_path, dfs_explored = DFS.find_path(self.graph, start, goal)

        return {
            "start": start,
            "goal": goal,
            "bfs": {
                "path": bfs_path,
                "length": len(bfs_path) if bfs_path else 0,
                "explored": bfs_explored
            },
            "dfs": {
                "path": dfs_path,
                "length": len(dfs_path) if dfs_path else 0,
                "explored": dfs_explored
            }
        }
