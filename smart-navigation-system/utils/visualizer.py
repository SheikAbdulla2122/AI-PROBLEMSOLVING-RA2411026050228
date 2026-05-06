import networkx as nx
import matplotlib.pyplot as plt

class GraphVisualizer:
    @staticmethod
    def display_graph(adj_list, path=None, title="Graph Visualization"):
        """
        Visualizes the graph using networkx and matplotlib.
        Highlights the search path if provided.
        """
        G = nx.Graph()
        
        # Add edges from adjacency list
        for u, neighbors in adj_list.items():
            for v in neighbors:
                G.add_edge(u, v)

        if not G.nodes():
            print("[Visualizer] No nodes to display.")
            return

        # Layout
        pos = nx.spring_layout(G, seed=42) 
        
        plt.figure(figsize=(10, 7), facecolor='black')
        plt.title(title, fontsize=14, fontweight='bold', color='white')

        # Draw base graph
        nx.draw(G, pos, with_labels=True, 
                node_color='#1A1A1A', 
                node_size=2000, 
                edge_color='#444444',
                width=1.5,
                font_size=12, 
                font_weight='bold',
                font_color='white')

        # Highlight Path
        if path and len(path) > 1:
            path_edges = list(zip(path, path[1:]))
            
            # Path nodes (highlighted)
            nx.draw_networkx_nodes(G, pos, nodelist=path, node_color='#E0FF00', node_size=2200)
            
            # Distinct colors for Start and Goal
            nx.draw_networkx_nodes(G, pos, nodelist=[path[0]], node_color='#34D399', node_size=2500) # Start
            nx.draw_networkx_nodes(G, pos, nodelist=[path[-1]], node_color='#FB923C', node_size=2500) # Goal
            
            # Redraw labels for highlighted nodes to ensure black text contrast
            nx.draw_networkx_labels(G, pos, 
                                    labels={node: node for node in path},
                                    font_color='black', 
                                    font_size=12, 
                                    font_weight='bold')

            # Path edges (Thick line)
            nx.draw_networkx_edges(G, pos, edgelist=path_edges, edge_color='#E0FF00', width=4)

        plt.gca().set_facecolor('black')
        plt.axis('off')
        plt.tight_layout()
        plt.show()
