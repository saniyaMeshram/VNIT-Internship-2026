import ast


def detect_concepts(code: str):
    """
    Detect programming concepts from Python source code.

    This is the first version of the universal
    concept detection system for ExplainMate Pro.
    """

    concepts = set()

    # --------------------------------------------------
    # PARSE CODE
    # --------------------------------------------------

    try:
        tree = ast.parse(code)
    except SyntaxError:
        return ["syntax_error"]

    # --------------------------------------------------
    # FUNCTION / RECURSION
    # --------------------------------------------------

    function_names = set()

    for node in ast.walk(tree):

        if isinstance(node, ast.FunctionDef):
            function_names.add(node.name)
            concepts.add("function")

    # Detect function calls and recursion
    for node in ast.walk(tree):

        if isinstance(node, ast.Call):

            if isinstance(node.func, ast.Name):

                function_name = node.func.id

                if function_name in function_names:
                    concepts.add("function_call")

                    # Recursion
                    if any(
                        isinstance(n, ast.FunctionDef)
                        and n.name == function_name
                        for n in ast.walk(tree)
                        if n is not node
                    ):
                        concepts.add("recursion")

    # --------------------------------------------------
    # LOOPS
    # --------------------------------------------------

    for node in ast.walk(tree):

        if isinstance(node, ast.For):
            concepts.add("loop")
            concepts.add("for_loop")

        elif isinstance(node, ast.While):
            concepts.add("loop")
            concepts.add("while_loop")

    # --------------------------------------------------
    # CONDITIONS
    # --------------------------------------------------

    for node in ast.walk(tree):

        if isinstance(node, ast.If):
            concepts.add("condition")

    # --------------------------------------------------
    # DATA STRUCTURES
    # --------------------------------------------------

    for node in ast.walk(tree):

        # List / Array
        if isinstance(node, ast.List):
            concepts.add("array")

        # Dictionary / HashMap
        elif isinstance(node, ast.Dict):
            concepts.add("dictionary")
            concepts.add("hash_map")

        # Set
        elif isinstance(node, ast.Set):
            concepts.add("set")

        # Tuple
        elif isinstance(node, ast.Tuple):
            concepts.add("tuple")

    # --------------------------------------------------
    # INDEXING
    # --------------------------------------------------

    for node in ast.walk(tree):

        if isinstance(node, ast.Subscript):
            concepts.add("indexing")

    # --------------------------------------------------
    # COMPARISONS
    # --------------------------------------------------

    for node in ast.walk(tree):

        if isinstance(node, ast.Compare):
            concepts.add("comparison")

    # --------------------------------------------------
    # ARITHMETIC
    # --------------------------------------------------

    for node in ast.walk(tree):

        if isinstance(node, ast.BinOp):
            concepts.add("arithmetic")

    # --------------------------------------------------
    # RETURN
    # --------------------------------------------------

    for node in ast.walk(tree):

        if isinstance(node, ast.Return):
            concepts.add("return")

    # --------------------------------------------------
    # STRING
    # --------------------------------------------------

    for node in ast.walk(tree):

        if isinstance(node, ast.Constant):

            if isinstance(node.value, str):
                concepts.add("string")

    # --------------------------------------------------
    # ALGORITHM DETECTION
    # --------------------------------------------------

    lowered = code.lower()

    # Searching
    if "binary_search" in lowered:
        concepts.add("binary_search")

    if "linear_search" in lowered:
        concepts.add("linear_search")

    # Sorting
    if "bubble_sort" in lowered:
        concepts.add("bubble_sort")

    if "selection_sort" in lowered:
        concepts.add("selection_sort")

    if "insertion_sort" in lowered:
        concepts.add("insertion_sort")

    if "merge_sort" in lowered:
        concepts.add("merge_sort")

    if "quick_sort" in lowered:
        concepts.add("quick_sort")

    # --------------------------------------------------
    # STACK
    # --------------------------------------------------

    if "stack" in lowered:
        concepts.add("stack")

    if ".append(" in lowered and ".pop(" in lowered:
        concepts.add("stack")

    # --------------------------------------------------
    # QUEUE
    # --------------------------------------------------

    if "queue" in lowered:
        concepts.add("queue")

    if "deque" in lowered:
        concepts.add("queue")

    # --------------------------------------------------
    # LINKED LIST
    # --------------------------------------------------

    linked_list_keywords = [
        "linkedlist",
        "linked_list",
        "node.next",
        "next = node"
    ]

    if any(keyword in lowered for keyword in linked_list_keywords):
        concepts.add("linked_list")

    # --------------------------------------------------
    # TREE
    # --------------------------------------------------

    tree_keywords = [
        "tree",
        "treenode",
        "tree_node",
        "left = node",
        "right = node"
    ]

    if any(keyword in lowered for keyword in tree_keywords):
        concepts.add("tree")

    # --------------------------------------------------
    # GRAPH
    # --------------------------------------------------

    graph_keywords = [
        "graph",
        "adjacency",
        "neighbors",
        "neighbours"
    ]

    if any(keyword in lowered for keyword in graph_keywords):
        concepts.add("graph")

    # --------------------------------------------------
    # BFS
    # --------------------------------------------------

    if "bfs" in lowered:
        concepts.add("bfs")

    if "breadth_first" in lowered:
        concepts.add("bfs")

    # --------------------------------------------------
    # DFS
    # --------------------------------------------------

    if "dfs" in lowered:
        concepts.add("dfs")

    if "depth_first" in lowered:
        concepts.add("dfs")

    # --------------------------------------------------
    # DYNAMIC PROGRAMMING
    # --------------------------------------------------

    dp_keywords = [
        "dynamic programming",
        "dynamic_programming",
        "memoization",
        "memo",
        "tabulation",
        "dp ="
    ]

    if any(keyword in lowered for keyword in dp_keywords):
        concepts.add("dynamic_programming")

    # --------------------------------------------------
    # GREEDY
    # --------------------------------------------------

    if "greedy" in lowered:
        concepts.add("greedy")

    # --------------------------------------------------
    # SLIDING WINDOW
    # --------------------------------------------------

    sliding_window_keywords = [
        "sliding window",
        "sliding_window",
        "window_size"
    ]

    if any(keyword in lowered for keyword in sliding_window_keywords):
        concepts.add("sliding_window")

    # --------------------------------------------------
    # TWO POINTER
    # --------------------------------------------------

    two_pointer_keywords = [
        "two pointer",
        "two_pointer",
        "left =",
        "right ="
    ]

    if any(keyword in lowered for keyword in two_pointer_keywords):
        concepts.add("two_pointer")

    # --------------------------------------------------
    # HEAP
    # --------------------------------------------------

    heap_keywords = [
        "heap",
        "heapq",
        "heappush",
        "heappop"
    ]

    if any(keyword in lowered for keyword in heap_keywords):
        concepts.add("heap")

    # --------------------------------------------------
    # FALLBACK
    # --------------------------------------------------

    if not concepts:
        concepts.add("general_python")

    return sorted(concepts)