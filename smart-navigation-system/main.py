import os
import sys

# Adding current directory to sys.path to ensure imports work correctly
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from src.navigation import NavigationSystem
from utils.input_handler import InputHandler
from utils.display import Display
from utils.visualizer import GraphVisualizer

def main():
    display = Display()
    input_handler = InputHandler()
    
    display.print_header("Smart Navigation System (BFS vs DFS)")
    
    try:
        # Get edges from user
        num_edges = input_handler.get_int_input("Enter the number of edges: ")
        edges = []
        print("Enter edges (e.g., A B):")
        for i in range(num_edges):
            u, v = input_handler.get_edge_input(f"Edge {i+1}: ")
            edges.append((u, v))
            
        # Initialize Navigation System
        nav_system = NavigationSystem(edges)
        
        # Get start and goal nodes
        start_node = input_handler.get_string_input("Enter Start Node: ")
        goal_node = input_handler.get_string_input("Enter Goal Node: ")
        
        # Run comparison
        results = nav_system.compare_algorithms(start_node, goal_node)
        
        # Display results
        display.show_results(results)
        display.show_comparison_summary(results)
        
        # Launch Visualization
        if results['bfs']['path'] or results['dfs']['path']:
            print("\n[Action] Launching Visualization Window...")
            # We'll visualize BFS path as the default primary path
            GraphVisualizer.display_graph(
                nav_system.graph.adj_list, 
                path=results['bfs']['path'], 
                title=f"Navigation Topology: {start_node} -> {goal_node} (BFS Path Highlighted)"
            )
        
    except ValueError as e:
        display.print_error(str(e))
    except KeyboardInterrupt:
        print("\nProgram terminated by user.")
    except Exception as e:
        display.print_error(f"An unexpected error occurred: {e}")

if __name__ == "__main__":
    main()
