import ast


# ============================================================
# SAFE VALUE HELPERS
# ============================================================

def _safe_number(value, default=-1):
    """
    Safely convert a value to an integer.

    This prevents errors such as:

        '<' not supported between instances
        of 'int' and 'NoneType'
    """

    if value is None:
        return default

    if isinstance(value, bool):
        return int(value)

    if isinstance(value, int):
        return value

    if isinstance(value, float):
        return int(value)

    if isinstance(value, str):
        try:
            return int(value)
        except (ValueError, TypeError):
            return default

    return default


# ============================================================
# GET TARGET FROM CODE
# ============================================================

def _get_target(code):
    """
    Find:

        target = 3

    from the user's Python code.

    If no target is found, use 3 as a demo value.
    """

    try:
        tree = ast.parse(code)

        for node in ast.walk(tree):

            if isinstance(node, ast.Assign):

                for target_node in node.targets:

                    if isinstance(target_node, ast.Name):

                        if target_node.id == "target":

                            if isinstance(
                                node.value,
                                ast.Constant
                            ):

                                return node.value.value

    except Exception:
        pass

    return 3


# ============================================================
# GET ARRAY FROM CODE
# ============================================================

def _get_array(code):
    """
    Find an array such as:

        arr = [1, 2, 3, 4, 5]

    from the user's code.
    """

    try:
        tree = ast.parse(code)

        for node in ast.walk(tree):

            if isinstance(node, ast.Assign):

                for target_node in node.targets:

                    if isinstance(
                        target_node,
                        ast.Name
                    ):

                        if target_node.id in (
                            "arr",
                            "array"
                        ):

                            if isinstance(
                                node.value,
                                ast.List
                            ):

                                values = []

                                for element in node.value.elts:

                                    if isinstance(
                                        element,
                                        ast.Constant
                                    ):

                                        values.append(
                                            element.value
                                        )

                                if values:
                                    return values

    except Exception:
        pass

    return [
        1,
        2,
        3,
        4,
        5
    ]


# ============================================================
# GENERIC LINE EXPLANATION
# ============================================================

def explain_execution_line(
    code_line,
    variables=None
):
    """
    Generate beginner-friendly English explanation
    for a Python line.
    """

    if variables is None:
        variables = {}

    if code_line is None:
        return (
            "The program is executing the next step."
        )

    code_line = code_line.strip()

    if not code_line:
        return (
            "This line is empty, so there is nothing "
            "to execute."
        )

    # --------------------------------------------------------
    # COMMENT
    # --------------------------------------------------------

    if code_line.startswith("#"):

        return (
            "This is a comment. Comments help programmers "
            "understand the code, but Python does not execute them."
        )

    # --------------------------------------------------------
    # IMPORT
    # --------------------------------------------------------

    if (
        code_line.startswith("import ")
        or code_line.startswith("from ")
    ):

        return (
            "This line imports code from a Python module "
            "so we can use its functionality."
        )

    # --------------------------------------------------------
    # FUNCTION
    # --------------------------------------------------------

    if code_line.startswith("def "):

        function_name = (
            code_line[4:]
            .split("(")[0]
            .strip()
        )

        return (
            f"We are defining a function called "
            f"{function_name}. A function is a reusable "
            f"block of code that performs a specific task."
        )

    # --------------------------------------------------------
    # CLASS
    # --------------------------------------------------------

    if code_line.startswith("class "):

        class_name = (
            code_line[6:]
            .split("(")[0]
            .split(":")[0]
            .strip()
        )

        return (
            f"We are defining a class called {class_name}. "
            f"A class is used to create objects with related "
            f"data and behavior."
        )

    # --------------------------------------------------------
    # IF
    # --------------------------------------------------------

    if code_line.startswith("if "):

        return (
            "This line checks a condition. If the condition "
            "is true, the code inside this block will execute."
        )

    # --------------------------------------------------------
    # ELIF
    # --------------------------------------------------------

    if code_line.startswith("elif "):

        return (
            "The previous condition was false, so the program "
            "checks this new condition."
        )

    # --------------------------------------------------------
    # ELSE
    # --------------------------------------------------------

    if code_line.startswith("else"):

        return (
            "The previous conditions were false, so the "
            "program executes the else block."
        )

    # --------------------------------------------------------
    # WHILE
    # --------------------------------------------------------

    if code_line.startswith("while "):

        return (
            "This is a while loop. The program repeats the "
            "instructions inside the loop while the condition "
            "is true."
        )

    # --------------------------------------------------------
    # FOR
    # --------------------------------------------------------

    if code_line.startswith("for "):

        return (
            "This is a for loop. The program repeats the "
            "instructions for each item in the sequence."
        )

    # --------------------------------------------------------
    # RETURN
    # --------------------------------------------------------

    if code_line.startswith("return "):

        return (
            "This line sends a value back from the function "
            "and finishes the current function call."
        )

    # --------------------------------------------------------
    # PRINT
    # --------------------------------------------------------

    if code_line.startswith("print("):

        return (
            "This line displays the result or information "
            "on the screen."
        )

    # --------------------------------------------------------
    # APPEND
    # --------------------------------------------------------

    if ".append(" in code_line:

        return (
            "This line adds a new value to a list."
        )

    # --------------------------------------------------------
    # ASSIGNMENT
    # --------------------------------------------------------

    comparison_operators = [
        "==",
        "<=",
        ">=",
        "!=",
        "+=",
        "-=",
        "*=",
        "/="
    ]

    is_comparison = any(
        operator in code_line
        for operator in comparison_operators
    )

    if "=" in code_line and not is_comparison:

        variable_name = (
            code_line
            .split("=", 1)[0]
            .strip()
        )

        return (
            f"We store a value inside the variable "
            f"'{variable_name}'. This value can be used "
            f"later in the program."
        )

    # --------------------------------------------------------
    # DEFAULT
    # --------------------------------------------------------

    return (
        f"The program is executing this instruction: "
        f"{code_line}"
    )


# ============================================================
# BINARY SEARCH LINE EXPLANATION
# ============================================================

def explain_binary_search_line(
    code_line,
    variables=None,
    arr=None,
    target=3
):
    """
    Generate simple-English explanation specifically
    for Binary Search.
    """

    if variables is None:
        variables = {}

    if arr is None:
        arr = [
            1,
            2,
            3,
            4,
            5
        ]

    if code_line is None:
        return (
            "The program is executing the next "
            "Binary Search step."
        )

    code_line = code_line.strip()

    # --------------------------------------------------------
    # FUNCTION
    # --------------------------------------------------------

    if code_line.startswith(
        "def binary_search"
    ):

        return (
            "This function searches for a target value "
            "inside a sorted array. Binary Search repeatedly "
            "checks the middle of the current search range."
        )

    # --------------------------------------------------------
    # LEFT
    # --------------------------------------------------------

    if code_line.startswith("left ="):

        left = _safe_number(
            variables.get("left"),
            0
        )

        return (
            f"We set the left boundary to {left}. "
            f"This tells us where the current search range starts."
        )

    # --------------------------------------------------------
    # RIGHT
    # --------------------------------------------------------

    if code_line.startswith("right ="):

        right = _safe_number(
            variables.get("right"),
            len(arr) - 1
        )

        return (
            f"We set the right boundary to {right}. "
            f"This tells us where the current search range ends."
        )

    # --------------------------------------------------------
    # WHILE
    # --------------------------------------------------------

    if code_line.startswith("while "):

        left = _safe_number(
            variables.get("left")
        )

        right = _safe_number(
            variables.get("right")
        )

        if (
            left != -1
            and right != -1
        ):

            if left <= right:

                return (
                    f"The search range is still valid. "
                    f"Left is {left} and right is {right}, "
                    f"so we continue searching."
                )

            return (
                f"The search range is empty. "
                f"Left is {left} and right is {right}, "
                f"so the search stops."
            )

        return (
            "We check whether there are still elements "
            "available to search."
        )

    # --------------------------------------------------------
    # MID
    # --------------------------------------------------------

    if code_line.startswith("mid ="):

        left = _safe_number(
            variables.get("left")
        )

        right = _safe_number(
            variables.get("right")
        )

        mid = _safe_number(
            variables.get("mid")
        )

        if (
            left != -1
            and right != -1
            and mid != -1
        ):

            return (
                f"We calculate the middle position. "
                f"Left is {left}, right is {right}, "
                f"and the middle index is {mid}."
            )

        return (
            "We calculate the middle position of the "
            "current search range."
        )

    # --------------------------------------------------------
    # IF COMPARISON
    # --------------------------------------------------------

    if code_line.startswith(
        "if arr[mid] == target"
    ):

        mid = _safe_number(
            variables.get("mid")
        )

        if (
            mid >= 0
            and isinstance(arr, list)
            and mid < len(arr)
        ):

            value = arr[mid]

            if value == target:

                return (
                    f"The middle value is {value} and "
                    f"the target is {target}. They are equal, "
                    f"so the target is found."
                )

            return (
                f"The middle value is {value}, but the target "
                f"is {target}. They are different, so we continue."
            )

        return (
            "We check whether the middle value is equal "
            "to the target."
        )

    # --------------------------------------------------------
    # ELIF COMPARISON
    # --------------------------------------------------------

    if code_line.startswith(
        "elif arr[mid] < target"
    ):

        mid = _safe_number(
            variables.get("mid")
        )

        if (
            mid >= 0
            and isinstance(arr, list)
            and mid < len(arr)
        ):

            value = arr[mid]

            return (
                f"The middle value is {value} and the target "
                f"is {target}. Because {value} is smaller than "
                f"{target}, we search the right half."
            )

        return (
            "The middle value is smaller than the target, "
            "so we search the right half."
        )

    # --------------------------------------------------------
    # LEFT UPDATE
    # --------------------------------------------------------

    if code_line.startswith(
        "left = mid + 1"
    ):

        mid = _safe_number(
            variables.get("mid")
        )

        if mid >= 0:

            new_left = mid + 1

            return (
                f"The middle value is too small. "
                f"We move the left boundary to {new_left} "
                f"and search the right half."
            )

        return (
            "We move the left boundary forward to search "
            "the right half."
        )

    # --------------------------------------------------------
    # RIGHT UPDATE
    # --------------------------------------------------------

    if code_line.startswith(
        "right = mid - 1"
    ):

        mid = _safe_number(
            variables.get("mid")
        )

        if mid >= 0:

            new_right = mid - 1

            return (
                f"The middle value is too large. "
                f"We move the right boundary to {new_right} "
                f"and search the left half."
            )

        return (
            "We move the right boundary backward to search "
            "the left half."
        )

    # --------------------------------------------------------
    # RETURN MID
    # --------------------------------------------------------

    if code_line.startswith(
        "return mid"
    ):

        mid = _safe_number(
            variables.get("mid")
        )

        if mid >= 0:

            return (
                f"The target has been found. "
                f"We return index {mid}."
            )

        return (
            "The target has been found, so we return "
            "its position."
        )

    # --------------------------------------------------------
    # RETURN -1
    # --------------------------------------------------------

    if code_line.startswith(
        "return -1"
    ):

        return (
            "The target was not found in the array, "
            "so the function returns minus one."
        )

    # --------------------------------------------------------
    # GENERIC
    # --------------------------------------------------------

    return explain_execution_line(
        code_line,
        variables
    )


# ============================================================
# CREATE EVENT
# ============================================================

def _make_event(
    step_number,
    line_number,
    code_line,
    full_code,
    explanation,
    variables=None,
    array=None,
    target=None,
    left=None,
    right=None,
    mid=None
):
    """
    Create one standardized visualization event.

    IMPORTANT:
    Every event contains the COMPLETE source code.
    This allows the video renderer to display the
    entire code and highlight only the current line.
    """

    if variables is None:
        variables = {}

    if array is None:
        array = [
            1,
            2,
            3,
            4,
            5
        ]

    return {

        "step": step_number,

        "type": "code_execution",

        # Current source line
        "line": line_number,

        "line_number": line_number,

        "highlight_line": line_number,

        # Current source code line
        "code": code_line,

        # COMPLETE CODE
        "full_code": full_code,

        "source_code": full_code,

        "code_lines": full_code.splitlines(),

        # Runtime variables
        "variables": variables,

        # Algorithm data
        "array": array,

        "target": target,

        "left": left,

        "right": right,

        "mid": mid,

        # English explanation
        "message": explanation,

        "explanation": explanation,

        # Used later by voice assistant
        "voice": explanation
    }


# ============================================================
# REAL EXECUTION EVENTS
# ============================================================

def create_execution_events(
    code,
    execution_result
):
    """
    Convert actual execution tracker data into
    line-by-line visualization events.

    The execution tracker tells us which source line
    actually executed.

    The COMPLETE code is attached to every event.
    """

    if not execution_result:
        return []

    steps = execution_result.get(
        "steps",
        []
    )

    if not steps:
        return []

    events = []

    for index, step in enumerate(steps):

        line_number = _safe_number(
            step.get("line_number"),
            0
        )

        code_line = step.get(
            "code",
            ""
        )

        variables = step.get(
            "variables",
            {}
        )

        if variables is None:
            variables = {}

        explanation = explain_execution_line(
            code_line,
            variables
        )

        events.append(
            _make_event(
                step_number=index + 1,
                line_number=line_number,
                code_line=code_line,
                full_code=code,
                explanation=explanation,
                variables=variables
            )
        )

    return events


# ============================================================
# BINARY SEARCH REAL EXECUTION EVENTS
# ============================================================

def create_binary_search_events(
    code,
    execution_result
):
    """
    Convert actual Binary Search execution into
    detailed visualization events.
    """

    arr = _get_array(code)

    target = _get_target(code)

    if not isinstance(arr, list):
        arr = [
            1,
            2,
            3,
            4,
            5
        ]

    steps = []

    if execution_result:

        steps = execution_result.get(
            "steps",
            []
        )

    if not steps:
        return []

    events = []

    previous_variables = {}

    for index, step in enumerate(steps):

        line_number = _safe_number(
            step.get("line_number"),
            0
        )

        code_line = step.get(
            "code",
            ""
        )

        variables = step.get(
            "variables",
            {}
        )

        if variables is None:
            variables = {}

        # ----------------------------------------------------
        # Keep previous values when tracker does not
        # provide a variable on a particular line.
        # ----------------------------------------------------

        merged_variables = dict(
            previous_variables
        )

        merged_variables.update(
            variables
        )

        previous_variables = merged_variables

        left = _safe_number(
            merged_variables.get("left"),
            0
        )

        right = _safe_number(
            merged_variables.get(
                "right"
            ),
            len(arr) - 1
        )

        mid = _safe_number(
            merged_variables.get("mid"),
            -1
        )

        # ----------------------------------------------------
        # Calculate a safe demonstration mid
        # ----------------------------------------------------

        if mid == -1:

            if (
                left >= 0
                and right >= left
            ):

                mid = (
                    left + right
                ) // 2

        explanation = explain_binary_search_line(
            code_line,
            merged_variables,
            arr,
            target
        )

        events.append(
            _make_event(
                step_number=index + 1,
                line_number=line_number,
                code_line=code_line,
                full_code=code,
                explanation=explanation,
                variables=merged_variables,
                array=arr,
                target=target,
                left=left,
                right=right,
                mid=mid
            )
        )

    return events


# ============================================================
# STATIC LINE-BY-LINE EVENTS
# ============================================================

def create_static_code_events(
    code
):
    """
    Create one video step for EVERY source line.

    This is used when the code has not actually been
    executed.

    Empty lines are also preserved visually.
    """

    if not code:
        return []

    lines = code.splitlines()

    if not lines:
        return []

    events = []

    for index, original_line in enumerate(lines):

        line_number = index + 1

        # Keep indentation in code display.
        code_line = original_line.rstrip()

        # For explanation only.
        explanation = explain_execution_line(
            code_line,
            {}
        )

        events.append(
            _make_event(
                step_number=index + 1,
                line_number=line_number,
                code_line=code_line,
                full_code=code,
                explanation=explanation,
                variables={}
            )
        )

    return events


# ============================================================
# STATIC BINARY SEARCH EVENTS
# ============================================================

def create_binary_search_static_events(
    code
):
    """
    Create one video step for EVERY line of Binary Search.

    This is the most important function for your
    line-by-line explanation video.
    """

    if not code:
        return []

    lines = code.splitlines()

    if not lines:
        return []

    arr = _get_array(code)

    target = _get_target(code)

    if not isinstance(arr, list):
        arr = [
            1,
            2,
            3,
            4,
            5
        ]

    events = []

    # --------------------------------------------------------
    # Demonstration state
    # --------------------------------------------------------

    left = 0

    right = len(arr) - 1

    mid = -1

    # --------------------------------------------------------
    # Process EVERY source line
    # --------------------------------------------------------

    for index, original_line in enumerate(lines):

        line_number = index + 1

        # Preserve indentation.
        code_line = original_line.rstrip()

        stripped = code_line.strip()

        # ----------------------------------------------------
        # Calculate demonstration state based on current line
        # ----------------------------------------------------

        if stripped.startswith("left ="):

            left = 0

        elif stripped.startswith("right ="):

            right = len(arr) - 1

        elif stripped.startswith("mid ="):

            if left <= right:

                mid = (
                    left + right
                ) // 2

        elif stripped.startswith(
            "elif arr[mid] < target"
        ):

            if (
                mid >= 0
                and mid < len(arr)
            ):

                if arr[mid] < target:

                    left = mid + 1

        elif stripped.startswith(
            "left = mid + 1"
        ):

            if mid >= 0:

                left = mid + 1

        elif stripped.startswith(
            "right = mid - 1"
        ):

            if mid >= 0:

                right = mid - 1

        # ----------------------------------------------------
        # For comparison lines, calculate mid if possible
        # ----------------------------------------------------

        if (
            "arr[mid]" in stripped
            and mid == -1
        ):

            if left <= right:

                mid = (
                    left + right
                ) // 2

        # ----------------------------------------------------
        # Explanation
        # ----------------------------------------------------

        explanation = explain_binary_search_line(
            code_line,
            {
                "left": left,
                "right": right,
                "mid": mid
            },
            arr,
            target
        )

        # ----------------------------------------------------
        # Create event
        # ----------------------------------------------------

        events.append(
            _make_event(
                step_number=index + 1,
                line_number=line_number,
                code_line=code_line,
                full_code=code,
                explanation=explanation,
                variables={
                    "left": left,
                    "right": right,
                    "mid": mid
                },
                array=arr,
                target=target,
                left=left,
                right=right,
                mid=mid
            )
        )

    return events


# ============================================================
# BINARY SEARCH FALLBACK
# ============================================================

def create_binary_search_fallback_events():

    code = """def binary_search(arr, target):
    left = 0
    right = len(arr) - 1

    while left <= right:
        mid = (left + right) // 2

        if arr[mid] == target:
            return mid

        elif arr[mid] < target:
            left = mid + 1

        else:
            right = mid - 1

    return -1"""

    return create_binary_search_static_events(
        code
    )


# ============================================================
# GENERIC ALGORITHM FALLBACK
# ============================================================

def create_algorithm_fallback_events(
    algorithm,
    analysis
):
    """
    Fallback for algorithms when no source code
    or execution information is available.
    """

    if algorithm == "bfs":

        return [
            {
                "step": 1,
                "type": "code_execution",
                "line": 1,
                "highlight_line": 1,
                "code": "queue = [start]",
                "full_code": "queue = [start]",
                "source_code": "queue = [start]",
                "code_lines": ["queue = [start]"],
                "queue": [0],
                "message":
                    "Add the starting node to the queue.",
                "explanation":
                    "BFS explores a graph level by level. "
                    "We start by putting the first node into "
                    "the queue.",
                "voice":
                    "BFS explores a graph level by level. "
                    "We start by putting the first node "
                    "into the queue."
            },
            {
                "step": 2,
                "type": "code_execution",
                "line": 2,
                "highlight_line": 2,
                "code": "node = queue.pop(0)",
                "full_code": "node = queue.pop(0)",
                "source_code": "node = queue.pop(0)",
                "code_lines": [
                    "node = queue.pop(0)"
                ],
                "node": 0,
                "message":
                    "Take the first node from the queue.",
                "explanation":
                    "We remove the first node from the "
                    "queue and visit it.",
                "voice":
                    "We remove the first node from the "
                    "queue and visit it."
            }
        ]

    if algorithm == "dfs":

        return [
            {
                "step": 1,
                "type": "code_execution",
                "line": 1,
                "highlight_line": 1,
                "code": "visit(start)",
                "full_code": "visit(start)",
                "source_code": "visit(start)",
                "code_lines": [
                    "visit(start)"
                ],
                "node": 0,
                "message":
                    "Visit the starting node.",
                "explanation":
                    "DFS starts by visiting the first node "
                    "and then tries to go deeper.",
                "voice":
                    "DFS starts by visiting the first node "
                    "and then tries to go deeper."
            },
            {
                "step": 2,
                "type": "code_execution",
                "line": 2,
                "highlight_line": 2,
                "code": "visit(next_node)",
                "full_code": "visit(next_node)",
                "source_code": "visit(next_node)",
                "code_lines": [
                    "visit(next_node)"
                ],
                "node": 1,
                "message":
                    "Move deeper into the graph.",
                "explanation":
                    "DFS follows one path as deeply as "
                    "possible before going back.",
                "voice":
                    "DFS follows one path as deeply as "
                    "possible before going back."
            }
        ]

    if algorithm == "merge_sort":

        return [
            {
                "step": 1,
                "type": "code_execution",
                "line": 1,
                "highlight_line": 1,
                "code": "mid = len(arr) // 2",
                "full_code":
                    "mid = len(arr) // 2",
                "source_code":
                    "mid = len(arr) // 2",
                "code_lines":
                    ["mid = len(arr) // 2"],
                "message":
                    "Find the middle.",
                "explanation":
                    "Merge Sort divides the array into "
                    "smaller parts. We first find the middle.",
                "voice":
                    "Merge Sort divides the array into "
                    "smaller parts. We first find the middle."
            },
            {
                "step": 2,
                "type": "code_execution",
                "line": 2,
                "highlight_line": 2,
                "code": "merge(left, right)",
                "full_code":
                    "merge(left, right)",
                "source_code":
                    "merge(left, right)",
                "code_lines":
                    ["merge(left, right)"],
                "message":
                    "Merge the sorted parts.",
                "explanation":
                    "After sorting the smaller parts, "
                    "we combine them into one sorted array.",
                "voice":
                    "After sorting the smaller parts, "
                    "we combine them into one sorted array."
            }
        ]

    if algorithm == "n_queens":

        return [
            {
                "step": 1,
                "type": "code_execution",
                "line": 1,
                "highlight_line": 1,
                "code":
                    "board[row][col] = 1",
                "full_code":
                    "board[row][col] = 1",
                "source_code":
                    "board[row][col] = 1",
                "code_lines":
                    ["board[row][col] = 1"],
                "row": 0,
                "col": 0,
                "message":
                    "Try placing a queen.",
                "explanation":
                    "We try placing a queen in the "
                    "current position.",
                "voice":
                    "We try placing a queen in the "
                    "current position."
            }
        ]

    if algorithm == "knapsack":

        return [
            {
                "step": 1,
                "type": "code_execution",
                "line": 1,
                "highlight_line": 1,
                "code":
                    "dp = [[0] * (capacity + 1)]",
                "full_code":
                    "dp = [[0] * (capacity + 1)]",
                "source_code":
                    "dp = [[0] * (capacity + 1)]",
                "code_lines":
                    [
                        "dp = [[0] * (capacity + 1)]"
                    ],
                "message":
                    "Create the DP table.",
                "explanation":
                    "The dynamic programming table stores "
                    "the best value for different capacities.",
                "voice":
                    "The dynamic programming table stores "
                    "the best value for different capacities."
            }
        ]

    if algorithm == "climbing_stairs":

        return [
            {
                "step": 1,
                "type": "code_execution",
                "line": 1,
                "highlight_line": 1,
                "code":
                    "dp[i] = dp[i-1] + dp[i-2]",
                "full_code":
                    "dp[i] = dp[i-1] + dp[i-2]",
                "source_code":
                    "dp[i] = dp[i-1] + dp[i-2]",
                "code_lines":
                    [
                        "dp[i] = dp[i-1] + dp[i-2]"
                    ],
                "message":
                    "Calculate the next value.",
                "explanation":
                    "The number of ways to reach the "
                    "current step comes from the previous "
                    "two steps.",
                "voice":
                    "The number of ways to reach the "
                    "current step comes from the previous "
                    "two steps."
            }
        ]

    # --------------------------------------------------------
    # Generic fallback
    # --------------------------------------------------------

    functions = len(
        analysis.get(
            "functions",
            []
        )
    )

    loops = len(
        analysis.get(
            "loops",
            []
        )
    )

    conditions = len(
        analysis.get(
            "conditions",
            []
        )
    )

    return [
        {
            "step": 1,
            "type": "analysis",
            "line": 1,
            "highlight_line": 1,
            "code": "",
            "full_code": "",
            "source_code": "",
            "code_lines": [],
            "message":
                "Let's understand the code.",
            "explanation":
                "We will go through the program "
                "step by step.",
            "voice":
                "Let's go through the program "
                "step by step."
        },
        {
            "step": 2,
            "type": "analysis",
            "line": 1,
            "highlight_line": 1,
            "code": "",
            "full_code": "",
            "source_code": "",
            "code_lines": [],
            "message":
                f"Found {functions} function(s).",
            "explanation":
                f"The program contains {functions} "
                f"function(s).",
            "voice":
                f"The program contains {functions} "
                f"functions."
        },
        {
            "step": 3,
            "type": "analysis",
            "line": 1,
            "highlight_line": 1,
            "code": "",
            "full_code": "",
            "source_code": "",
            "code_lines": [],
            "message":
                f"Found {loops} loop(s).",
            "explanation":
                f"The program contains {loops} loop(s). "
                f"Loops repeat instructions.",
            "voice":
                f"The program contains {loops} loops."
        },
        {
            "step": 4,
            "type": "analysis",
            "line": 1,
            "highlight_line": 1,
            "code": "",
            "full_code": "",
            "source_code": "",
            "code_lines": [],
            "message":
                f"Found {conditions} condition(s).",
            "explanation":
                f"The program contains {conditions} "
                f"condition(s).",
            "voice":
                f"The program contains {conditions} "
                f"conditions."
        }
    ]


# ============================================================
# MAIN FUNCTION
# ============================================================

def create_visualization_events(
    algorithm,
    analysis,
    code,
    execution_result=None
):
    """
    Main function used by video_service.py.

    Priority:

    1. Real execution
    2. Static line-by-line explanation
    3. Algorithm fallback
    """

    # --------------------------------------------------------
    # Safety
    # --------------------------------------------------------

    if code is None:
        code = ""

    if analysis is None:
        analysis = {}

    # ========================================================
    # REAL EXECUTION
    # ========================================================

    if execution_result:

        steps = execution_result.get(
            "steps",
            []
        )

        if steps:

            if algorithm == "binary_search":

                events = create_binary_search_events(
                    code,
                    execution_result
                )

            else:

                events = create_execution_events(
                    code,
                    execution_result
                )

            if events:

                return events

    # ========================================================
    # STATIC BINARY SEARCH
    # ========================================================

    if algorithm == "binary_search":

        events = create_binary_search_static_events(
            code
        )

        if events:

            return events

        return create_binary_search_fallback_events()

    # ========================================================
    # STATIC GENERIC CODE
    # ========================================================

    static_events = create_static_code_events(
        code
    )

    if static_events:

        return static_events

    # ========================================================
    # ALGORITHM FALLBACK
    # ========================================================

    return create_algorithm_fallback_events(
        algorithm,
        analysis
    )