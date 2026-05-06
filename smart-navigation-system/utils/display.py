class Display:
    """
    Handles output and comparison logic for the user.
    """
    def print_header(self, title):
        print("\n" + "=" * 50)
        print(f"{title.center(50)}")
        print("=" * 50 + "\n")

    def print_error(self, message):
        print(f"\n[ERROR] {message}")

    def show_results(self, results):
        print(f"Navigation from '{results['start']}' to '{results['goal']}':\n")
        
        # BFS Results
        print("--- Breadth-First Search (BFS) ---")
        if results['bfs']['path']:
            print(f"Path: {' -> '.join(results['bfs']['path'])}")
            print(f"Path Length: {results['bfs']['length']}")
            print(f"Nodes Explored: {results['bfs']['explored']}")
        else:
            print("No path exists using BFS.")
        print()

        # DFS Results
        print("--- Depth-First Search (DFS) ---")
        if results['dfs']['path']:
            print(f"Path: {' -> '.join(results['dfs']['path'])}")
            print(f"Path Length: {results['dfs']['length']}")
            print(f"Nodes Explored: {results['dfs']['explored']}")
        else:
            print("No path exists using DFS.")
        print()

    def show_comparison_summary(self, results):
        print("-" * 50)
        print("COMPARISON SUMMARY")
        print("-" * 50)
        
        bfs = results['bfs']
        dfs = results['dfs']
        
        if not bfs['path'] and not dfs['path']:
            print("Conclusion: No path exists between the selected nodes.")
            return

        # Optimal path logic
        if bfs['length'] < dfs['length']:
            print(f"Optimal Algorithm for Path Length: BFS (Length: {bfs['length']} vs {dfs['length']})")
        elif bfs['length'] > dfs['length']:
            print(f"Optimal Algorithm for Path Length: DFS (Length: {dfs['length']} vs {bfs['length']})")
        else:
            print(f"Both algorithms found a path of the same length ({bfs['length']}).")

        # Efficiency logic
        if bfs['explored'] < dfs['explored']:
            print(f"More Efficient (Fewer Nodes Explored): BFS ({bfs['explored']} vs {dfs['explored']})")
        elif bfs['explored'] > dfs['explored']:
            print(f"More Efficient (Fewer Nodes Explored): DFS ({dfs['explored']} vs {bfs['explored']})")
        else:
            print("Both algorithms explored the same number of nodes.")
            
        print("\nNote: BFS always guarantees the shortest path in an unweighted graph,")
        print("while DFS may find a longer path depending on exploration order.")
        print("-" * 50 + "\n")
