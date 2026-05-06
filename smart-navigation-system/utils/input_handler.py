class InputHandler:
    """
    Handles user inputs with validation.
    """
    def get_int_input(self, prompt):
        while True:
            try:
                value = int(input(prompt))
                if value < 0:
                    print("Error: Please enter a non-negative integer.")
                    continue
                return value
            except ValueError:
                print("Error: Invalid input. Please enter a valid number.")

    def get_string_input(self, prompt):
        while True:
            value = input(prompt).strip()
            if not value:
                print("Error: Input cannot be empty.")
                continue
            return value

    def get_edge_input(self, prompt):
        while True:
            try:
                line = input(prompt).strip().split()
                if len(line) != 2:
                    print("Error: Please provide two nodes separated by space (e.g., A B).")
                    continue
                return line[0], line[1]
            except Exception:
                print("Error: Invalid edge format.")
