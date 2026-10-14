
import ast
from collections import defaultdict
from typing import Any


CONDITION_TYPES = (ast.If, ast.While, ast.For, ast.IfExp)


def _safe_value(value: Any) -> str:
    """Convert a value into a JSON-friendly display string."""
    try:
        result = repr(value)
    except Exception:
        result = str(type(value).__name__)
    return result[:200]


def _line_kind(source_line: str) -> str:
    """Classify a source line for graph visualization."""
    stripped = source_line.strip()

    if not stripped:
        return "statement"
    if stripped.startswith(("def ", "async def ")):
        return "function"
    if stripped.startswith(("if ", "elif ", "else:", "match ", "case ")):
        return "condition"
    if stripped.startswith(("for ", "while ")):
        return "loop"
    if stripped.startswith("return"):
        return "return"
    if stripped.startswith(("break", "continue")):
        return "loop_control"
    return "statement"


def _add_edge(edges, source, target, edge_type, label):
    """Add an edge only when both endpoints exist."""
    if not source or not target or source == target:
        return

    edge_id = f"{source}->{target}:{edge_type}:{label}"

    if any(edge["id"] == edge_id for edge in edges):
        return

    edges.append({
        "id": edge_id,
        "source": source,
        "target": target,
        "type": edge_type,
        "label": label,
    })


def build_logic_graph(
    code: str,
    execution_result: dict[str, Any] | None = None,
) -> dict[str, Any]:
    """
    Build a graph from executed steps.

    Execution edges represent observed step order.
    Branch and loop edges are inferred from Python source structure.
    Inferred edges are not proof that a branch was executed.
    """
    execution_result = execution_result or {}
    steps = execution_result.get("steps") or []
    source_lines = code.splitlines()

    nodes = []
    edges = []
    visit_counts = defaultdict(int)
    node_ids_by_line = defaultdict(list)

    try:
        tree = ast.parse(code)
    except (SyntaxError, ValueError):
        tree = None

    conditions = {}
    function_lines = {}
    control_blocks = []

    if tree is not None:
        for item in ast.walk(tree):
            if isinstance(item, (ast.If, ast.While, ast.For)):
                if isinstance(item, (ast.If, ast.While)):
                    expression = ast.get_source_segment(code, item.test)
                else:
                    expression = ast.get_source_segment(code, item.iter)

                conditions[item.lineno] = {
                    "kind": (
                        "loop"
                        if isinstance(item, (ast.For, ast.While))
                        else "condition"
                    ),
                    "expression": expression,
                }

                body_lines = [
                    child.lineno
                    for statement in item.body
                    for child in ast.walk(statement)
                    if hasattr(child, "lineno")
                ]
                body_lines = sorted(set(body_lines))

                else_lines = [
                    child.lineno
                    for statement in getattr(item, "orelse", [])
                    for child in ast.walk(statement)
                    if hasattr(child, "lineno")
                ]
                else_lines = sorted(set(else_lines))

                control_blocks.append({
                    "line": item.lineno,
                    "kind": "loop" if isinstance(item, (ast.For, ast.While)) else "condition",
                    "body_lines": body_lines,
                    "else_lines": else_lines,
                })

            elif isinstance(item, (ast.FunctionDef, ast.AsyncFunctionDef)):
                function_lines[item.lineno] = item.name

    # Build nodes from the execution tracker steps.
    for index, step in enumerate(steps):
        line_number = step.get("line_number")

        if not isinstance(line_number, int):
            continue
        if line_number < 1 or line_number > len(source_lines):
            continue

        visit_counts[line_number] += 1
        node_id = f"step-{step.get('step', index + 1)}"

        source_line = step.get("code") or source_lines[line_number - 1]
        condition_info = conditions.get(line_number, {})
        kind = condition_info.get("kind", _line_kind(source_line))

        variables = step.get("variables") or {}
        if not isinstance(variables, dict):
            variables = {}

        node = {
            "id": node_id,
            "step": step.get("step", index + 1),
            "line_number": line_number,
            "code": source_line,
            "kind": kind,
            "label": source_line.strip()[:100] or f"Line {line_number}",
            "visit": visit_counts[line_number],
            "condition": condition_info.get("expression"),
            "function": function_lines.get(line_number),
            "variables": {
                str(name): _safe_value(value)
                for name, value in variables.items()
            },
            "explanation": step.get("explanation", ""),
        }

        nodes.append(node)
        node_ids_by_line[line_number].append(node_id)

    # Connect observed execution steps in their recorded order.
    for previous, current in zip(nodes, nodes[1:]):
        _add_edge(
            edges,
            previous["id"],
            current["id"],
            "execution",
            "next",
        )

    # Infer branch and loop relationships from Python's syntax tree.
    # These are structural hints, not runtime branch tracing.
    for block in control_blocks:
        condition_line = block["line"]
        condition_nodes = node_ids_by_line.get(condition_line, [])

        if not condition_nodes:
            continue

        condition_node = condition_nodes[-1]

        if block["kind"] == "condition":
            body_nodes = [
                node_ids_by_line[line][0]
                for line in block["body_lines"]
                if node_ids_by_line.get(line)
            ]
            else_nodes = [
                node_ids_by_line[line][0]
                for line in block["else_lines"]
                if node_ids_by_line.get(line)
            ]

            if body_nodes:
                _add_edge(
                    edges,
                    condition_node,
                    body_nodes[0],
                    "branch",
                    "true",
                )

            if else_nodes:
                _add_edge(
                    edges,
                    condition_node,
                    else_nodes[0],
                    "branch",
                    "false",
                )

        elif block["kind"] == "loop":
            body_nodes = [
                node_ids_by_line[line][0]
                for line in block["body_lines"]
                if node_ids_by_line.get(line)
            ]

            if body_nodes:
                _add_edge(
                    edges,
                    condition_node,
                    body_nodes[0],
                    "loop",
                    "body",
                )

                _add_edge(
                    edges,
                    body_nodes[-1],
                    condition_node,
                    "loop_back",
                    "repeat",
                )

    return {
        "version": 1,
        "nodes": nodes,
        "edges": edges,
        "metadata": {
            "node_count": len(nodes),
            "edge_count": len(edges),
            "execution_success": execution_result.get("success"),
            "execution_error": execution_result.get("error", ""),
        },
    }
