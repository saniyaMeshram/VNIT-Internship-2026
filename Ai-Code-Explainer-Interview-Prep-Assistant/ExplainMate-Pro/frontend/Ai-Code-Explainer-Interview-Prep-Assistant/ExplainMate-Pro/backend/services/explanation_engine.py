import ast


def explain_line(code, line_number, variables=None):
    """
    Generate a beginner-friendly English explanation
    for one executed line.
    """

    if variables is None:
        variables = {}

    lines = code.splitlines()

    if line_number < 1 or line_number > len(lines):
        return {
            "summary": "Unknown line",
            "logic": "This line could not be analyzed.",
            "details": []
        }

    source_line = lines[line_number - 1].strip()

    if not source_line:
        return {
            "summary": "Empty line",
            "logic": "This line does not execute any operation.",
            "details": []
        }

    # --------------------------------------------------
    # FUNCTION DEFINITION
    # --------------------------------------------------

    if source_line.startswith("def "):

        try:
            tree = ast.parse(source_line + "\n    pass")
            node = tree.body[0]

            if isinstance(node, ast.FunctionDef):

                parameters = [
                    arg.arg
                    for arg in node.args.args
                ]

                return {
                    "summary": f"Define the function '{node.name}'.",
                    "logic": (
                        f"We create a reusable function called "
                        f"'{node.name}'. "
                        f"It receives {', '.join(parameters)} "
                        f"as input."
                    ),
                    "details": [
                        f"Function: {node.name}",
                        f"Inputs: {', '.join(parameters)}"
                    ]
                }

        except Exception:
            pass

    # --------------------------------------------------
    # WHILE LOOP
    # --------------------------------------------------

    if source_line.startswith("while "):

        condition = source_line[6:].rstrip(":")

        left = variables.get("left")
        right = variables.get("right")

        if left is not None and right is not None:

            try:
                left_num = int(left)
                right_num = int(right)
                result = left_num <= right_num

                return {
                    "summary": "Check whether the search range is valid.",
                    "logic": (
                        f"We check whether left ({left_num}) "
                        f"is less than or equal to right ({right_num})."
                    ),
                    "details": [
                        f"left = {left_num}",
                        f"right = {right_num}",
                        f"Condition: {left_num} <= {right_num}",
                        f"Result: {result}"
                    ]
                }

            except Exception:
                pass

        return {
            "summary": "Repeat while the condition is true.",
            "logic": (
                f"The program continues the loop while "
                f"'{condition}' is true."
            ),
            "details": [
                f"Condition: {condition}"
            ]
        }

    # --------------------------------------------------
    # IF
    # --------------------------------------------------

    if source_line.startswith("if "):

        condition = source_line[3:].rstrip(":")

        # Binary search condition
        if "arr[mid]" in condition and "target" in condition:

            try:
                arr = ast.literal_eval(
                    variables.get("arr", "[]")
                )

                mid = int(
                    variables.get("mid", "0")
                )

                target = int(
                    variables.get("target", "0")
                )

                value = arr[mid]
                result = value == target

                return {
                    "summary": "Check whether the middle value is the target.",
                    "logic": (
                        f"We look at arr[{mid}], which is {value}, "
                        f"and compare it with the target {target}."
                    ),
                    "details": [
                        f"Middle index: {mid}",
                        f"Middle value: {value}",
                        f"Target: {target}",
                        f"{value} == {target}",
                        f"Result: {result}"
                    ]
                }

            except Exception:
                pass

        return {
            "summary": "Check a condition.",
            "logic": (
                f"The program checks whether "
                f"'{condition}' is true."
            ),
            "details": [
                f"Condition: {condition}"
            ]
        }

    # --------------------------------------------------
    # ELIF
    # --------------------------------------------------

    if source_line.startswith("elif "):

        condition = source_line[5:].rstrip(":")

        if "arr[mid]" in condition and "target" in condition:

            try:
                arr = ast.literal_eval(
                    variables.get("arr", "[]")
                )

                mid = int(
                    variables.get("mid", "0")
                )

                target = int(
                    variables.get("target", "0")
                )

                value = arr[mid]
                result = value < target

                return {
                    "summary": "Check whether the target is larger.",
                    "logic": (
                        f"The middle value is {value}. "
                        f"We check whether {value} < {target}."
                    ),
                    "details": [
                        f"Middle value: {value}",
                        f"Target: {target}",
                        f"{value} < {target}",
                        f"Result: {result}"
                    ]
                }

            except Exception:
                pass

        return {
            "summary": "Check another condition.",
            "logic": (
                f"The previous condition was false, "
                f"so we now check '{condition}'."
            ),
            "details": [
                f"Condition: {condition}"
            ]
        }

    # --------------------------------------------------
    # ELSE
    # --------------------------------------------------

    if source_line == "else:":

        return {
            "summary": "Execute the alternative case.",
            "logic": (
                "The previous conditions were false, "
                "so the program executes this alternative."
            ),
            "details": []
        }

    # --------------------------------------------------
    # MID CALCULATION
    # --------------------------------------------------

    if source_line.startswith("mid ="):

        left = variables.get("left")
        right = variables.get("right")

        if left is not None and right is not None:

            try:
                left_num = int(left)
                right_num = int(right)

                mid = (left_num + right_num) // 2

                return {
                    "summary": "Calculate the middle position.",
                    "logic": (
                        f"We find the middle of the current range. "
                        f"({left_num} + {right_num}) // 2 = {mid}."
                    ),
                    "details": [
                        f"left = {left_num}",
                        f"right = {right_num}",
                        f"Calculation: ({left_num} + {right_num}) // 2",
                        f"mid = {mid}"
                    ]
                }

            except Exception:
                pass

    # --------------------------------------------------
    # LEFT UPDATE
    # --------------------------------------------------

    if source_line.startswith("left = mid + 1"):

        mid = variables.get("mid")

        if mid is not None:

            try:
                mid_num = int(mid)
                new_left = mid_num + 1

                return {
                    "summary": "Move the left boundary forward.",
                    "logic": (
                        f"The middle value was too small, "
                        f"so we ignore the left half. "
                        f"We move left to mid + 1 = {new_left}."
                    ),
                    "details": [
                        f"mid = {mid_num}",
                        f"New left = {mid_num} + 1",
                        f"left = {new_left}"
                    ]
                }

            except Exception:
                pass

    # --------------------------------------------------
    # RIGHT UPDATE
    # --------------------------------------------------

    if source_line.startswith("right = mid - 1"):

        mid = variables.get("mid")

        if mid is not None:

            try:
                mid_num = int(mid)
                new_right = mid_num - 1

                return {
                    "summary": "Move the right boundary backward.",
                    "logic": (
                        f"The middle value was too large, "
                        f"so we ignore the right half. "
                        f"We move right to mid - 1 = {new_right}."
                    ),
                    "details": [
                        f"mid = {mid_num}",
                        f"New right = {new_right}",
                        f"right = {new_right}"
                    ]
                }

            except Exception:
                pass

    # --------------------------------------------------
    # RETURN
    # --------------------------------------------------

    if source_line.startswith("return "):

        value = source_line[7:].strip()

        if value in variables:

            return {
                "summary": f"Return {variables[value]}.",
                "logic": (
                    f"The function finishes and sends "
                    f"the value {variables[value]} back."
                ),
                "details": [
                    f"Returned variable: {value}",
                    f"Returned value: {variables[value]}"
                ]
            }

        return {
            "summary": "Return a result.",
            "logic": (
                f"The function returns the result of '{value}'."
            ),
            "details": [
                f"Return expression: {value}"
            ]
        }

    # --------------------------------------------------
    # PRINT
    # --------------------------------------------------

    if source_line.startswith("print("):

        content = source_line[6:-1].strip()

        if content in variables:

            return {
                "summary": f"Display {variables[content]}.",
                "logic": (
                    f"The program displays the value stored "
                    f"in '{content}'."
                ),
                "details": [
                    f"Variable: {content}",
                    f"Value: {variables[content]}"
                ]
            }

        return {
            "summary": "Display output.",
            "logic": "The program displays information on the screen.",
            "details": []
        }

    # --------------------------------------------------
    # ASSIGNMENT
    # --------------------------------------------------

    if "=" in source_line:

        if (
            "==" not in source_line
            and "<=" not in source_line
            and ">=" not in source_line
            and "!=" not in source_line
        ):

            parts = source_line.split("=", 1)

            variable = parts[0].strip()
            expression = parts[1].strip()

            current_value = variables.get(variable)

            if current_value is not None:

                return {
                    "summary": f"Update '{variable}'.",
                    "logic": (
                        f"The program updates '{variable}' "
                        f"using '{expression}'. "
                        f"The new value is {current_value}."
                    ),
                    "details": [
                        f"Variable: {variable}",
                        f"Expression: {expression}",
                        f"Current value: {current_value}"
                    ]
                }

            return {
                "summary": f"Set the variable '{variable}'.",
                "logic": (
                    f"The program calculates the value using "
                    f"'{expression}' and stores it in '{variable}'."
                ),
                "details": [
                    f"Variable: {variable}",
                    f"Expression: {expression}"
                ]
            }

    # --------------------------------------------------
    # FUNCTION CALL
    # --------------------------------------------------

    if "(" in source_line and ")" in source_line:

        return {
            "summary": "Call a function.",
            "logic": (
                "The program calls a function to perform "
                "an operation."
            ),
            "details": [
                f"Code: {source_line}"
            ]
        }

    # --------------------------------------------------
    # FALLBACK
    # --------------------------------------------------

    return {
        "summary": "Execute this line.",
        "logic": f"The program executes: {source_line}",
        "details": []
    }


def explain_execution(code, execution_result):
    """
    Add beginner-friendly English explanations
    to every execution step.
    """

    if not execution_result.get("success"):

        return {
            "success": False,
            "steps": [],
            "output": execution_result.get("output", ""),
            "error": execution_result.get(
                "error",
                "Execution failed."
            )
        }

    explained_steps = []

    for step in execution_result.get("steps", []):

        explanation = explain_line(
            code=code,
            line_number=step["line_number"],
            variables=step.get("variables", {})
        )

        new_step = dict(step)

        new_step["explanation"] = explanation

        explained_steps.append(new_step)

    return {
        "success": True,
        "steps": explained_steps,
        "output": execution_result.get("output", ""),
        "error": execution_result.get("error", "")
    }