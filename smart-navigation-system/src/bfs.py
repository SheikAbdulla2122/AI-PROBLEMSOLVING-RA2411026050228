from collections import deque

class BFS:
    """
    Implements Breadth-First Search algorithm to find the shortest path.
    """
    @staticmethod
    def find_path(graph, start, goal):
        if not graph.has_node(start) or not graph.has_node(goal):
            return None, 0

        queue = deque([(start, [start])])
        visited = {start}
        nodes_explored = 0

        while queue:
            current_node, path = queue.popleft()
            nodes_explored += 1

            if current_node == goal:
                return path, nodes_explored

            for neighbor in graph.get_neighbors(current_node):
                if neighbor not in visited:
                    visited.add(neighbor)
                    queue.append((neighbor, path + [neighbor]))

        return None, nodes_explored
