# Smart Navigation System (BFS vs DFS)

A modular Python project that demonstrates graph navigation using Breadth-First Search (BFS) and Depth-First Search (DFS) algorithms.

## Features
- Undirected Graph Construction
- BFS and DFS Pathfinding
- Comparison of Path Length and Exploration Complexity
- Input Validation

## How to Run in VS Code

1. **Install Python**: Ensure you have Python installed (3.7+ recommended).
2. **Install Dependencies**: Run the following command in your terminal:
   ```bash
   pip install networkx matplotlib
   ```
3. **Open Project**: Open the `smart-navigation-system` folder in VS Code.
3. **Open Terminal**: Go to `Terminal -> New Terminal`.
4. **Run main.py (CLI)**: Type the following command and press Enter:
   ```bash
   python main.py
   ```
5. **Run gui.py (GUI)**: To use the graphical interface, type:
   ```bash
   python gui.py
   ```
6. **Follow Prompts**: Enter the edges, start node, and goal node as requested.

## Sample Input
```
Enter the number of edges: 5
Enter edges (e.g., A B):
Edge 1: A B
Edge 2: B C
Edge 3: C D
Edge 4: A D
Edge 5: D E
Enter Start Node: A
Enter Goal Node: E
```

## Folder Structure
```
smart-navigation-system/
│
├── main.py              # Entry point
├── src/
│   ├── __init__.py
│   ├── graph.py         # Graph logic
│   ├── bfs.py           # BFS algorithm
│   ├── dfs.py           # DFS algorithm
│   ├── navigation.py    # Orchestrator
│
├── utils/
│   ├── __init__.py
│   ├── input_handler.py # Input validation
│   ├── display.py       # Output formatting
```

## BFS vs DFS: Simple Explanation
- **BFS (Breadth-First Search)**: Explores all neighbors at the current depth level before moving to nodes at the next depth level. It is like ripples in a pond. **Guarantees the shortest path** in unweighted graphs.
- **DFS (Depth-First Search)**: Goes as deep as possible along each branch before backtracking. It is like exploring a maze by sticking to one wall. Useful for visiting every node but **may not find the shortest path**.
