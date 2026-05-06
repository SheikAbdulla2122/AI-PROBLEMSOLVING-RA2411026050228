import tkinter as tk
from tkinter import ttk, messagebox
import os
import sys

# Ensure imports from src and utils work
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from src.navigation import NavigationSystem
from utils.visualizer import GraphVisualizer

class NavigationGUI:
    def __init__(self, root):
        self.root = root
        self.root.title("Smart Navigation System - BFS vs DFS")
        self.root.geometry("600x750")
        self.root.configure(bg="#f0f0f0")
        self.current_results = None
        self.current_nav_system = None

    def setup_ui(self):
        # Header
        header = tk.Label(self.root, text="Navigation Analytics System", font=("Helvetica", 18, "bold"), bg="#1a1a1a", fg="#e0ff00", pady=10)
        header.pack(fill=tk.X)

        # Input Frame
        input_frame = tk.LabelFrame(self.root, text=" Graph Configuration ", padx=10, pady=10, bg="#f0f0f0")
        input_frame.pack(fill=tk.X, padx=20, pady=10)

        tk.Label(input_frame, text="Edges (one per line, e.g., A B):", bg="#f0f0f0", font=("Helvetica", 10, "bold")).pack(anchor=tk.W)
        self.edge_text = tk.Text(input_frame, height=8, font=("Courier", 10))
        self.edge_text.pack(fill=tk.X, pady=5)
        self.edge_text.insert(tk.END, "A B\nB C\nC D\nA D\nD E")

        # Start/Goal Frame
        nodes_frame = tk.Frame(input_frame, bg="#f0f0f0")
        nodes_frame.pack(fill=tk.X, pady=5)

        tk.Label(nodes_frame, text="Start Node:", bg="#f0f0f0").grid(row=0, column=0, padx=5)
        self.start_node_entry = tk.Entry(nodes_frame, width=10)
        self.start_node_entry.grid(row=0, column=1, padx=5)
        self.start_node_entry.insert(0, "A")

        tk.Label(nodes_frame, text="Goal Node:", bg="#f0f0f0").grid(row=0, column=2, padx=5)
        self.goal_node_entry = tk.Entry(nodes_frame, width=10)
        self.goal_node_entry.grid(row=0, column=3, padx=5)
        self.goal_node_entry.insert(0, "E")

        # Run Button
        self.run_btn = tk.Button(self.root, text="EXECUTE ALGORITHMS", command=self.run_navigation, 
                                bg="#1a1a1a", fg="#e0ff00", font=("Helvetica", 11, "bold"), pady=10)
        self.run_btn.pack(fill=tk.X, padx=20, pady=10)

        # Visualize Button (Hidden initially)
        self.viz_btn = tk.Button(self.root, text="SHOW TOPOLOGY MAP", command=self.show_viz, 
                                bg="#FB923C", fg="white", font=("Helvetica", 10, "bold"), pady=5)
        
        # Results Frame
        res_frame = tk.LabelFrame(self.root, text=" Comparison Results ", padx=10, pady=10, bg="#f0f0f0")
        res_frame.pack(fill=tk.BOTH, expand=True, padx=20, pady=10)

        self.result_area = tk.Text(res_frame, font=("Courier", 10), state=tk.DISABLED, bg="#ffffff")
        self.result_area.pack(fill=tk.BOTH, expand=True)

    def run_navigation(self):
        edge_data = self.edge_text.get("1.0", tk.END).strip().split('\n')
        start = self.start_node_entry.get().strip().upper()
        goal = self.goal_node_entry.get().strip().upper()

        if not edge_data or not start or not goal:
            messagebox.showerror("Error", "All fields are required!")
            return

        try:
            edges = []
            for line in edge_data:
                parts = line.split()
                if len(parts) == 2:
                    edges.append((parts[0].upper(), parts[1].upper()))
            
            self.current_nav_system = nav_system
            self.current_results = results
            
            self.display_results(results)
            self.viz_btn.pack(fill=tk.X, padx=20, pady=(0, 10))
        except Exception as e:
            messagebox.showerror("Graph Error", f"Error building graph: {str(e)}")

    def display_results(self, results):
        self.result_area.config(state=tk.NORMAL)
        self.result_area.delete("1.0", tk.END)
        
        output = []
        output.append(f"Route: {results['start']} -> {results['goal']}\n")
        output.append("-" * 40)
        
        # BFS
        output.append("BFS (Breadth-First Search):")
        if results['bfs']['path']:
            output.append(f" Path: {' -> '.join(results['bfs']['path'])}")
            output.append(f" Length: {results['bfs']['length']}")
            output.append(f" Visited: {results['bfs']['explored']} nodes")
        else:
            output.append(" No path found.")
        
        output.append("\nDFS (Depth-First Search):")
        if results['dfs']['path']:
            output.append(f" Path: {' -> '.join(results['dfs']['path'])}")
            output.append(f" Length: {results['dfs']['length']}")
            output.append(f" Visited: {results['dfs']['explored']} nodes")
        else:
            output.append(" No path found.")
        
        output.append("-" * 40)
        output.append("COMPARISON SUMMARY:")
        if results['bfs']['path'] and results['dfs']['path']:
            if results['bfs']['length'] < results['dfs']['length']:
                output.append(" Optimal: BFS (Shortest Path)")
            elif results['bfs']['length'] > results['dfs']['length']:
                output.append(" Optimal: DFS (Experimental)")
            else:
                output.append(" Efficiency: Paths are equal length.")
                
            if results['bfs']['explored'] < results['dfs']['explored']:
                output.append(f" Speed: BFS was more efficient ({results['bfs']['explored']} vs {results['dfs']['explored']})")
            else:
                output.append(f" Speed: DFS was more efficient ({results['dfs']['explored']} vs {results['bfs']['explored']})")

        self.result_area.insert(tk.END, "\n".join(output))
        self.result_area.config(state=tk.DISABLED)

    def show_viz(self):
        if self.current_results and self.current_nav_system:
            GraphVisualizer.display_graph(
                self.current_nav_system.graph.adj_list,
                path=self.current_results['bfs']['path'],
                title=f"Topology Map: {self.current_results['start']} -> {self.current_results['goal']}"
            )
        else:
            messagebox.showinfo("Wait", "Please execute algorithms first.")

if __name__ == "__main__":
    root = tk.Tk()
    app = NavigationGUI(root)
    root.mainloop()
