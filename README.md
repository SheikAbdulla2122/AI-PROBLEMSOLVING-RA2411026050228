# 🧠 Smart Navigation System using BFS & DFS

## 📌 Project Description

The Smart Navigation System is an AI-based application that finds a path between two nodes in a graph using search algorithms. It simulates how navigation systems determine routes between locations.

The system uses:

* **Breadth-First Search (BFS)** to find the shortest path
* **Depth-First Search (DFS)** to find a valid path

---

## 🎯 Objectives

* Implement BFS and DFS algorithms
* Compare their performance and behavior
* Understand basic AI search techniques

---

## ⚙️ Features

* User-defined graph input
* Start and goal node selection
* Path finding using BFS and DFS
* Displays:

  * Path found
  * Path length
  * Number of nodes explored
* Algorithm comparison output

---

## 🧩 Algorithms Used

### 🔹 Breadth-First Search (BFS)

* Explores nodes level by level
* Guarantees shortest path

### 🔹 Depth-First Search (DFS)

* Explores deeply before backtracking
* Does not guarantee shortest path

---

## 📁 Project Structure

```
smart-navigation-system/
│
├── main.py
├── src/
│   ├── graph.py
│   ├── bfs.py
│   ├── dfs.py
│   ├── navigation.py
│
├── utils/
│   ├── input_handler.py
│   ├── display.py
```

---

## 🚀 How to Run the Project

### ✅ Step 1: Install Python

Make sure Python is installed on your system.

### ✅ Step 2: Open Project in VS Code

Open the project folder in your code editor.

### ✅ Step 3: Run the Program

Open terminal and run:

```bash
python main.py
```

---

## 🧪 Sample Input

```
Enter number of edges: 5
Enter edge (u v): A B
Enter edge (u v): A C
Enter edge (u v): B D
Enter edge (u v): C D
Enter edge (u v): D E
Enter start node: A
Enter goal node: E
```

---

## 📊 Sample Output

```
BFS Path: A → B → D → E
DFS Path: A → C → D → E

BFS Path Length: 4
DFS Path Length: 4

Nodes Explored:
BFS: 4
DFS: 5
```

---

## ⚖️ Comparison

* BFS always finds the shortest path
* DFS may find a longer path but can be faster in some cases

---

## 🏁 Conclusion

This project demonstrates how basic AI search algorithms can be used to solve navigation problems efficiently. It provides a clear comparison between BFS and DFS in terms of pathfinding and performance.

---

## 👨‍💻 Author

**Sheik Abdulla S**
