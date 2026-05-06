class DFS:
    """
    Implements Depth-First Search algorithm to find a path.
    """
    @staticmethod
    def find_path(graph, start, goal):
        if not graph.has_node(start) or not graph.has_node(goal):
            return None, 0

        stack = [(start, [start])]
        visited = {start}
        nodes_explored = 0

        while stack:
            current_node, path = stack.pop()
            nodes_explored += 1

            if current_node == goal:
                return path, nodes_explored

            # Reversing neighbors to maintain similar exploration order to BFS for small examples
            # but note that DFS naturally goes deep.
            for neighbor in reversed(graph.get_neighbors(current_node)):
                if neighbor not in visited:
                    visited.add(neighbor)
                    stack.append((neighbor, path + [neighbor]))

        return None, nodes_explored
