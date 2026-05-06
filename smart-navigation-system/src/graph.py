class UndirectedGraph:
    """
    Represents an undirected graph using an adjacency list.
    """
    def __init__(self):
        self.adj_list = {}

    def add_edge(self, u, v):
        """
        Adds an edge between node u and v. 
        Handles undirected nature by adding to both adjacency lists.
        """
        if u not in self.adj_list:
            self.adj_list[u] = []
        if v not in self.adj_list:
            self.adj_list[v] = []
            
        # Avoid duplicate edges
        if v not in self.adj_list[u]:
            self.adj_list[u].append(v)
        if u not in self.adj_list[v]:
            self.adj_list[v].append(u)

    def get_neighbors(self, node):
        """Returns the neighbors of a given node."""
        return self.adj_list.get(node, [])

    def has_node(self, node):
        """Checks if a node exists in the graph."""
        return node in self.adj_list
