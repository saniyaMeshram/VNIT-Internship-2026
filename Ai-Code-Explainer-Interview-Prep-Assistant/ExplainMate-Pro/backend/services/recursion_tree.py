
import ast
import contextlib
import io
import sys
import traceback


def trace_recursion_tree(code: str, max_calls: int = 300) -> dict:
    """
    Trace Python function calls and return a tree suitable
    for rendering a connected recursion diagram.

    Only use this prototype with trusted code. It is not a
    security sandbox for executing arbitrary user programs.
    """
    nodes = []
    stack = []
    call_count = 0
    truncated = False
    output_buffer = io.StringIO()
    error = ""

    def tracer(frame, event, arg):
        nonlocal call_count, truncated

        if frame.f_code.co_filename != "<recursion_input>":
            return tracer

        if event == "call":
            # Avoid counting Python's internal/module-level frame.
            if frame.f_code.co_name == "<module>":
                return tracer

            if call_count >= max_calls:
                truncated = True
                return None

            call_count += 1
            parent_id = stack[-1] if stack else None
            node_id = call_count

            args = {}
            try:
                arg_names = frame.f_code.co_varnames[
                    :frame.f_code.co_argcount
                ]
                for name in arg_names:
                    value = frame.f_locals.get(name)
                    args[name] = repr(value)[:120]
            except Exception:
                pass

            node = {
                "id": node_id,
                "parentId": parent_id,
                "children": [],
                "function": frame.f_code.co_name,
                "line": frame.f_lineno,
                "args": args,
                "returnValue": None,
                "status": "running",
                "isRecursive": any(
                    nodes[item - 1]["function"] == frame.f_code.co_name
                    for item in stack
                ),
                "isBaseCase": False,
            }
            nodes.append(node)

            if parent_id is not None:
                nodes[parent_id - 1]["children"].append(node_id)

            stack.append(node_id)

        elif event == "return":
            # Match this frame to its node even when nested calls return.
            frame_id = None
            for node_id in reversed(stack):
                if nodes[node_id - 1]["function"] == frame.f_code.co_name:
                    frame_id = node_id
                    break

            if frame_id is not None:
                node = nodes[frame_id - 1]
                node["returnValue"] = repr(arg)[:160]
                node["status"] = "returned"

                # A leaf call that returns without calling itself is a
                # useful visual approximation of a base-case call.
                node["isBaseCase"] = len(node["children"]) == 0

                if frame_id in stack:
                    stack.remove(frame_id)

        return tracer

    try:
        parsed = ast.parse(code)
        if not any(isinstance(item, ast.FunctionDef) for item in ast.walk(parsed)):
            return {
                "success": False,
                "error": "No Python function definition found.",
                "nodes": [],
                "roots": [],
                "callCount": 0,
                "truncated": False,
                "output": "",
            }

        compiled = compile(parsed, "<recursion_input>", "exec")
        sys.settrace(tracer)
        with contextlib.redirect_stdout(output_buffer):
            exec(compiled, {"__name__": "__main__"})
    except Exception:
        error = traceback.format_exc(limit=3)
    finally:
        sys.settrace(None)

    roots = [
        node["id"] for node in nodes
        if node["parentId"] is None
    ]

    return {
        "success": not bool(error),
        "error": error,
        "output": output_buffer.getvalue(),
        "nodes": nodes,
        "roots": roots,
        "callCount": call_count,
        "truncated": truncated,
    }
