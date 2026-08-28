from typing import Any, Dict, List


def safe_int(value, default=None):
    try:
        return int(value)
    except (TypeError, ValueError):
        return default


def parse_value(value):
    """
    Convert tracked string values into useful Python values
    for visualization.
    """

    if isinstance(value, (int, float, bool, list, dict)):
        return value

    if not isinstance(value, str):
        return value

    text = value.strip()

    # Integer
    try:
        return int(text)
    except ValueError:
        pass

    # Float
    try:
        return float(text)
    except ValueError:
        pass

    # Simple list
    if text.startswith("[") and text.endswith("]"):
        try:
            import ast
            return ast.literal_eval(text)
        except Exception:
            return text

    return text


def build_visualization_events(explained_result):
    """
    Convert execution + explanation data into
    frontend/video-friendly visualization events.

    Every executed line becomes one event.
    """

    if not explained_result:
        return []

    if not explained_result.get("success"):
        return []

    events = []

    steps = explained_result.get("steps", [])

    for index, step in enumerate(steps, start=1):

        variables = {}

        for key, value in step.get("variables", {}).items():
            variables[key] = parse_value(value)

        explanation = step.get("explanation", {})

        if isinstance(explanation, str):
            summary = explanation
            logic = explanation
            details = []
        else:
            summary = explanation.get(
                "summary",
                "Executing this line."
            )

            logic = explanation.get(
                "logic",
                summary
            )

            details = explanation.get(
                "details",
                []
            )

        event = {
            "step": index,
            "line_number": step.get("line_number"),
            "code": step.get("code", "").strip(),
            "summary": summary,
            "logic": logic,
            "details": details,
            "variables": variables,
            "output": explained_result.get("output", ""),
        }

        # ------------------------------------------
        # Detect useful visualization information
        # ------------------------------------------

        event["visualization"] = detect_visualization_state(
            step,
            variables
        )

        events.append(event)

    return events


def detect_visualization_state(step, variables):
    """
    Detect common algorithmic states from the
    currently executed line and tracked variables.
    """

    code = step.get("code", "").strip()

    state = {
        "type": "code",
        "array": None,
        "left": None,
        "right": None,
        "mid": None,
        "target": None,
        "active_index": None,
        "comparison": None,
    }

    # ------------------------------------------
    # Binary Search
    # ------------------------------------------

    if (
        "left" in variables
        or "right" in variables
        or "mid" in variables
    ):

        state["type"] = "binary_search"

        state["left"] = safe_int(
            variables.get("left")
        )

        state["right"] = safe_int(
            variables.get("right")
        )

        state["mid"] = safe_int(
            variables.get("mid")
        )

        state["target"] = parse_value(
            variables.get("target")
        )

        state["array"] = parse_value(
            variables.get("arr")
        )

        if state["mid"] is not None:
            state["active_index"] = state["mid"]

        # Comparison detection

        if "==" in code:
            state["comparison"] = "equal"

        elif "<" in code:
            state["comparison"] = "less"

        elif ">" in code:
            state["comparison"] = "greater"

        return state

    # ------------------------------------------
    # Generic array visualization
    # ------------------------------------------

    for name in ("arr", "array", "nums", "values"):

        if name in variables:

            state["type"] = "array"

            state["array"] = parse_value(
                variables[name]
            )

            break

    return state