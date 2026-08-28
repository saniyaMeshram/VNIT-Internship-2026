def detect_algorithm(problem_title, code):
    """
    Detect the DSA algorithm from the selected problem.
    """

    title = (problem_title or "").lower()

    algorithms = {
        "binary search": "binary_search",
        "merge sort": "merge_sort",
        "two sum": "two_sum",
        "maximum subarray": "maximum_subarray",
        "reverse a string": "reverse_string",
        "reverse linked list": "reverse_linked_list",
        "valid parentheses": "valid_parentheses",
        "frequency counter": "frequency_counter",
        "binary tree traversal": "binary_tree_traversal",
        "maximum depth of binary tree": "maximum_depth",
        "bfs traversal": "bfs",
        "dfs traversal": "dfs",
        "climbing stairs": "climbing_stairs",
        "0/1 knapsack": "knapsack",
        "rat in a maze": "rat_in_maze",
        "n-queens": "n_queens",
        "sudoku solver": "sudoku",
        "generate permutations": "permutations",
    }

    for name, algorithm in algorithms.items():
        if name in title:
            return algorithm

    return "generic"